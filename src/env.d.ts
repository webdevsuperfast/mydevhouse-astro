/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly WP_GRAPHQL_URL?: string;
  readonly PUBLIC_CONTACT_WORKER_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
