# Contact Worker

Cloudflare Worker that accepts the project brief and forwards it to Contact Form 7.

## Flow

1. `ContactForm.astro` validates the fields and POSTs JSON to the Worker URL in `PUBLIC_CONTACT_WORKER_URL`.
2. The Worker checks the origin, honeypot and required fields.
3. The Worker posts the fields to
   `CF7_BASE_URL/wp-json/contact-form-7/v1/contact-forms/<formId>/feedback`.
4. Contact Form 7 returns `mail_sent` or `validation_failed`; the Worker relays the status.

## Configuration

`wrangler.toml`:

| Variable | Meaning |
|---|---|
| `CF7_BASE_URL` | WordPress origin, `https://cdn.mydevhouse.dev` |
| `CF7_FORM_ID` | Form reference supplied by the client, `c47674a` |
| `CF7_FORM_NUMERIC_ID` | Numeric CF7 form post ID, used for the REST path when set |
| `CF7_VERSION` | `_wpcf7_version` sent to CF7 |
| `ALLOWED_ORIGINS` | Comma-separated CORS/Origin allowlist |

Contact Form 7's REST route is registered as `contact-forms/(?P<id>\d+)/feedback`, so the
path needs a numeric form ID. `c47674a` is kept as the configured form reference; set
`CF7_FORM_NUMERIC_ID` to the numeric post ID if the endpoint returns 404.

## Commands

```bash
npm run worker:dev
npm run worker:deploy
```

Set `PUBLIC_CONTACT_WORKER_URL` for the Astro build to the deployed Worker URL
(for local development, `http://localhost:8787`).
