import { site } from '../config/site';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

type CF7Response = {
  status?: string;
  message?: string;
  invalid_fields?: { field?: string; message?: string }[];
};

declare global {
  interface Window {
    turnstile?: { reset: () => Promise<void> | void };
  }
}

const form = document.getElementById('projectForm') as HTMLFormElement | null;
const statusEl = document.getElementById('formStatus');

if (form && statusEl) {
  const rules: Record<string, (value: string) => string> = {
    fname: (value) => (value.trim().length >= 2 ? '' : 'Enter your name.'),
    email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address.'),
    service: (value) => (value ? '' : 'Choose a service.'),
    subject: (value) => (value.trim() ? '' : 'Add a subject.'),
    message: (value) => (value.trim().length >= 10 ? '' : 'Tell us a little more (at least 10 characters).'),
    website: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return '';
      try {
        const url = new URL(trimmed);
        return url.protocol === 'http:' || url.protocol === 'https:' ? '' : 'Enter a valid website URL, or leave it blank.';
      } catch {
        return 'Enter a valid website URL, or leave it blank.';
      }
    },
  };
  const fields = Object.keys(rules).map((name) => form.elements.namedItem(name) as Field);
  const submit = form.querySelector<HTMLButtonElement>('.form-submit');
  const endpoint = form.dataset.endpoint ?? '';

  const validate = (field: Field): boolean => {
    const message = rules[field.name](field.value);
    const error = document.getElementById(`error${field.name.charAt(0).toUpperCase()}${field.name.slice(1)}`);
    const wrap = field.closest('.field');
    if (error) error.textContent = message;
    wrap?.classList.toggle('is-invalid', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  };

  const showFieldError = (name: string, message: string): void => {
    const field = form.elements.namedItem(name) as Field | null;
    const error = document.getElementById(`error${name.charAt(0).toUpperCase()}${name.slice(1)}`);
    if (error) error.textContent = message;
    field?.closest('.field')?.classList.add('is-invalid');
    field?.setAttribute('aria-invalid', 'true');
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.closest('.field')?.classList.contains('is-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      fields.find((field) => field.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }

    const widget = form.querySelector('.cf-turnstile');
    const turnstileToken =
      (form.elements.namedItem('cf-turnstile-response') as HTMLInputElement | null)?.value ?? '';
    if (widget && !turnstileToken) {
      const message = "Verification hasn't finished yet. Please complete the check above, then send again.";
      statusEl.textContent = site.email ? `${message} Prefer email? ${site.email}` : message;
      return;
    }

    const data = new FormData(form);
    if (turnstileToken) data.append('_wpcf7_turnstile_response', turnstileToken);
    const honeypot = data.get('_gotcha');
    if (typeof honeypot === 'string' && honeypot.trim()) {
      statusEl.textContent = 'Thanks — your project details were sent. We reply with a quotation in 2–3 days.';
      form.reset();
      return;
    }

    submit?.setAttribute('disabled', 'true');
    statusEl.textContent = 'Sending your project details…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const payload = (await response.json().catch(() => ({}))) as CF7Response;
      if (!response.ok || payload.status !== 'mail_sent') {
        payload.invalid_fields?.forEach(({ field, message }) => {
          if (field && message) showFieldError(field, message);
        });
        throw new Error(payload.message || 'The message could not be sent.');
      }
      statusEl.textContent = payload.message || 'Thanks — your project details were sent. We reply with a quotation in 2–3 days.';
      form.reset();
      fields.forEach((field) => {
        field.closest('.field')?.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'The message could not be sent. Please try again.';
      statusEl.textContent = site.email ? `${message} Prefer email? ${site.email}` : message;
    } finally {
      submit?.removeAttribute('disabled');
      try {
        const result = window.turnstile?.reset() as Promise<void> | undefined;
        result?.catch(() => {});
      } catch {
        // Widget script not loaded; nothing to reset.
      }
    }
  });
}
