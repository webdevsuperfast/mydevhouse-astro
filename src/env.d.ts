/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly WP_GRAPHQL_URL?: string;
  readonly WP_GRAPHQL_USERNAME?: string;
  readonly WP_GRAPHQL_APP_PASSWORD?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
