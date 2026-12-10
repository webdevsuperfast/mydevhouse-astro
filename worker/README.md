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
| `CF7_FORM_ID` | CF7 form ID used in the REST path, currently `15` |
| `CF7_FORM_NUMERIC_ID` | Numeric CF7 form post ID, used for the REST path when set |
| `CF7_VERSION` | `_wpcf7_version` sent to CF7 |
| `CF7_UNIT_TAG` | `_wpcf7_unit_tag` expected by the Contact Form 7 form, currently `c47674a` |
| `ALLOWED_ORIGINS` | Comma-separated CORS/Origin allowlist |

Contact Form 7's REST route is registered as `contact-forms/(?P<id>\d+)/feedback`, so the
path needs a numeric form ID. `CF7_FORM_ID` is currently `15`; set `CF7_FORM_NUMERIC_ID`
to override it if the form changes or the endpoint returns 404.

## WAF allowlist header

If the WordPress CDN blocks Worker requests, set a shared secret:

```bash
npx wrangler secret put CF7_SHARED_SECRET --config worker/wrangler.toml
```

The Worker then sends `X-MDH-Contact-Token: <secret>` on the Contact Form 7 request. Add an
allow or skip rule in the CDN/WAF for
`POST /wp-json/contact-form-7/v1/contact-forms/<formId>/feedback` matching that header.
Keep the secret out of `wrangler.toml` and source control.

## Commands

```bash
npm run worker:dev
npm run worker:deploy
```

Set `PUBLIC_CONTACT_WORKER_URL` for the Astro build to the deployed Worker URL
(for local development, `http://localhost:8787`).
