import 'server-only';

import { createClient } from '@supabase/supabase-js';

import { requireEnv, supabaseEnv } from '@/lib/env';

import type { Database } from './database.types';

/**
 * Supabase client with the secret key. It bypasses row-level security, so use
 * it only for admin work that has already checked who is asking, and never
 * import it from a Client Component (`server-only` makes that a build error).
 */
export function createAdminClient() {
  const { url } = supabaseEnv();
  const secretKey = requireEnv('SUPABASE_SECRET_KEY', process.env.SUPABASE_SECRET_KEY);

  return createClient<Database>(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
