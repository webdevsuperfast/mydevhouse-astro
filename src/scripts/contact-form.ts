const form = document.getElementById('projectForm') as HTMLFormElement | null;
const statusEl = document.getElementById('formStatus');

if (form && statusEl) {
  const rules: Record<string, (value: string) => string> = {
    name: (value) => (value.trim().length >= 2 ? '' : 'Enter your name.'),
    email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address.'),
    service: (value) => (value ? '' : 'Choose a service.'),
    subject: (value) => (value.trim() ? '' : 'Add a subject.'),
    message: (value) => (value.trim().length >= 10 ? '' : 'Tell us a little more (at least 10 characters).'),
    website: (value) => (value.trim() ? '' : 'Enter your website.'),
  };
  const fields = Object.keys(rules).map((name) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement);
  const submit = form.querySelector<HTMLButtonElement>('.form-submit');
  const endpoint = form.dataset.endpoint ?? '';

  const validate = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    const message = rules[field.name](field.value);
    const error = document.getElementById(`error${field.name.charAt(0).toUpperCase()}${field.name.slice(1)}`);
    const wrap = field.closest('.field');
    if (error) error.textContent = message;
    wrap?.classList.toggle('is-invalid', Boolean(message));
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    return !message;
  };

  fields.forEach((field) => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => {
      if (field.closest('.field')?.classList.contains('is-invalid')) validate(field);
    });
  });

  form.addEventListener('submit', async (event) => {
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      event.preventDefault();
      fields.find((field) => field.getAttribute('aria-invalid') === 'true')?.focus();
      return;
    }

    if (!endpoint) {
      event.preventDefault();
      statusEl.textContent = 'The contact service is not configured. Please try again later.';
      return;
    }
    event.preventDefault();
    submit?.setAttribute('disabled', 'true');
    statusEl.textContent = 'Sending your project details…';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const payload = (await response.json().catch(() => ({}))) as { message?: string; ok?: boolean };
      if (!response.ok || payload.ok === false) {
        throw new Error(payload.message || 'The message could not be sent.');
      }
      statusEl.textContent = payload.message || 'Thanks — your project details were sent. We reply with a quotation in 2–3 days.';
      form.reset();
      fields.forEach((field) => {
        field.closest('.field')?.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
      });
    } catch (error) {
      statusEl.textContent = error instanceof Error ? error.message : 'The message could not be sent. Please try again.';
    } finally {
      submit?.removeAttribute('disabled');
    }
  });
}
