/**
 * Environment values, checked when they are used.
 *
 * There are no defaults and no fallbacks: a missing value throws with the
 * variable's name, which is the cheapest possible time to find out. Never add
 * a default to make an error go away.
 *
 * NEXT_PUBLIC_* values must be read with their full literal names
 * (process.env.NEXT_PUBLIC_X) so Next.js can inline them into the browser bundle.
 */

export function requireEnv(name: string, value: string | undefined): string {
  if (value === undefined || value.trim() === '') {
    throw new Error(`Required environment variable ${name} is not set. See .env.example.`);
  }
  return value;
}

export function supabaseEnv() {
  return {
    url: requireEnv('NEXT_PUBLIC_SUPABASE_URL', process.env.NEXT_PUBLIC_SUPABASE_URL),
    publishableKey: requireEnv(
      'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    ),
  };
}

export function siteUrl(): string {
  return requireEnv('NEXT_PUBLIC_SITE_URL', process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, '');
}
