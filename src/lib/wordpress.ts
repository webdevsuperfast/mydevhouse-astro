const DEFAULT_ENDPOINT = 'https://cdn.mydevhouse.dev/graphql';
const MAX_ATTEMPTS = 4;
const RETRY_DELAY_MS = 2000;
const AUTH_ERROR_PATTERN = /without authentication|not authorized|forbidden|not logged in/i;

class GraphQLAuthError extends Error {}

interface GraphQLResponse<T> {
  data?: T;
  errors?: { message: string }[];
  code?: string;
  message?: string;
}

const authHeaders = (): Record<string, string> => {
  const username = import.meta.env.WP_GRAPHQL_USERNAME;
  const password = import.meta.env.WP_GRAPHQL_APP_PASSWORD;
  if (!username || !password) return {};
  const binary = Array.from(
    new TextEncoder().encode(`${username}:${password}`),
    (byte) => String.fromCharCode(byte),
  ).join('');
  return { Authorization: `Basic ${btoa(binary)}` };
};

export async function fetchGraphQL<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const endpoint = import.meta.env.WP_GRAPHQL_URL || DEFAULT_ENDPOINT;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({ query, variables }),
      });
      const text = await response.text();
      let payload: GraphQLResponse<T>;
      try {
        payload = JSON.parse(text) as GraphQLResponse<T>;
      } catch {
        throw new Error(`WPGraphQL returned non-JSON (${response.status}): ${text.slice(0, 200)}`);
      }

      if (payload.errors?.length) {
        const message = payload.errors.map((e) => e.message).join('; ');
        if (AUTH_ERROR_PATTERN.test(message)) {
          throw new GraphQLAuthError(
            `WPGraphQL rejected the request as unauthenticated: ${message}. ` +
              'Set WP_GRAPHQL_USERNAME and WP_GRAPHQL_APP_PASSWORD (a WordPress Application Password) or make the field public in WPGraphQL.',
          );
        }
        throw new Error(`WPGraphQL errors: ${message}`);
      }
      if (!payload.data) {
        throw new Error(
          `WPGraphQL returned no data (${response.status}): ${payload.message ?? text.slice(0, 200)}`,
        );
      }
      return payload.data;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (lastError instanceof GraphQLAuthError) break;
      if (attempt < MAX_ATTEMPTS) {
        const { promise, resolve } = Promise.withResolvers<void>();
        setTimeout(resolve, RETRY_DELAY_MS * attempt);
        await promise;
      }
    }
  }

  throw new Error(`WPGraphQL request failed after ${MAX_ATTEMPTS} attempts: ${lastError?.message}`);
}
