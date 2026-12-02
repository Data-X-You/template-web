import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

import { supabaseEnv } from '@/lib/env';

import type { Database } from './database.types';

/**
 * Refreshes the Supabase session cookie. Called from src/proxy.ts.
 *
 * This is navigation, not security: row-level security in the database is
 * the gate. Pages that need a signed-in person check for one themselves.
 */
export async function updateSession(request: NextRequest) {
  const { url, publishableKey } = supabaseEnv();
  let response = NextResponse.next({ request });

  const supabase = createServerClient<Database>(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  // Do not put code between createServerClient and getClaims(): this call is
  // what validates and refreshes the session.
  await supabase.auth.getClaims();

  return response;
}
