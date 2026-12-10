interface Env {
  CF7_BASE_URL: string;
  CF7_FORM_ID: string;
  CF7_FORM_NUMERIC_ID?: string;
  CF7_VERSION?: string;
  CF7_SHARED_SECRET?: string;
  ALLOWED_ORIGINS?: string;
  CF7_UNIT_TAG: string;
}

const MAX_BODY_BYTES = 20_000;

const SERVICE_LABELS: Record<string, string> = {
  'application-development': 'Application Development',
  'mobile-development': 'Mobile Development',
  'web-development': 'Web Development',
};

const json = (body: unknown, status: number, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders },
  });

function corsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin') ?? '';
  const allowed = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] ?? '*';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

async function readPayload(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get('Content-Type') ?? '';
  if (contentType.includes('application/json')) {
    return (await request.json()) as Record<string, unknown>;
  }
  if (contentType.includes('form')) {
    return Object.fromEntries(await request.formData());
  }
  throw new Error('Unsupported content type. Send JSON or form data.');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== 'POST') {
      return json({ ok: false, message: 'Method not allowed.' }, 405, cors);
    }

    const origin = request.headers.get('Origin');
    const allowed = (env.ALLOWED_ORIGINS ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
    if (origin && allowed.length > 0 && !allowed.includes(origin)) {
      return json({ ok: false, message: 'Origin not allowed.' }, 403, cors);
    }

    const length = Number(request.headers.get('Content-Length') ?? 0);
    if (length > MAX_BODY_BYTES) {
      return json({ ok: false, message: 'Request body too large.' }, 413, cors);
    }

    let payload: Record<string, unknown>;
    try {
      payload = await readPayload(request);
    } catch (error) {
      return json({ ok: false, message: error instanceof Error ? error.message : 'Invalid body.' }, 400, cors);
    }

    const value = (key: string) => String(payload[key] ?? '').trim();

    if (value('_gotcha')) {
      return json({ ok: true, status: 'mail_sent', message: 'Thanks — your project details were sent.' }, 200, cors);
    }

    const name = value('name');
    const email = value('email');
    const service = value('service');
    const website = value('website');
    const subject = value('subject');
    const message = value('message');
    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !service ||
      !website ||
      !subject ||
      message.length < 10
    ) {
      return json(
        { ok: false, message: 'Check the required fields: name, email, service, website, subject and message.' },
        422,
        cors,
      );
    }

    const formId = env.CF7_FORM_NUMERIC_ID || env.CF7_FORM_ID;
    const formData = new FormData();
    formData.set('_wpcf7', formId);
    formData.set('_wpcf7_version', env.CF7_VERSION ?? '6.0');
    formData.set('_wpcf7_locale', 'en_US');
    formData.set('_wpcf7_unit_tag', env.CF7_UNIT_TAG);
    formData.set('_wpcf7_container_post', '0');
    formData.set('_wpcf7_is_ajax_call', '1');
    formData.set('name', name);
    formData.set('fname', name);
    formData.set('email', email);
    formData.set('service', SERVICE_LABELS[service] ?? service);
    formData.set('website', website);
    formData.set('subject', subject);
    formData.set('message', message);

    try {
      const response = await fetch(
        `${env.CF7_BASE_URL.replace(/\/$/, '')}/wp-json/contact-form-7/v1/contact-forms/${formId}/feedback`,
        {
          method: 'POST',
          body: formData,
          headers: env.CF7_SHARED_SECRET
            ? { 'X-MDH-Contact-Token': env.CF7_SHARED_SECRET }
            : {},
        },
      );
      const result = (await response.json().catch(() => ({}))) as {
        status?: string;
        message?: string;
        invalid_fields?: unknown;
      };

      if (result.status === 'mail_sent') {
        return json(
          {
            ok: true,
            status: result.status,
            message: result.message || 'Thanks — your project details were sent.',
          },
          200,
          cors,
        );
      }
      if (result.status === 'validation_failed') {
        return json(
          {
            ok: false,
            status: result.status,
            message: result.message || 'Contact Form 7 rejected the submission.',
            invalid_fields: result.invalid_fields ?? [],
          },
          422,
          cors,
        );
      }
      return json(
        {
          ok: false,
          status: result.status ?? 'error',
          message: result.message || `Contact Form 7 returned ${response.status}.`,
        },
        502,
        cors,
      );
    } catch (error) {
      return json(
        {
          ok: false,
          message: error instanceof Error ? `Could not reach Contact Form 7: ${error.message}` : 'Could not reach Contact Form 7.',
        },
        502,
        cors,
      );
    }
  },
};
