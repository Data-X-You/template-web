import type { NextRequest } from 'next/server';

import { updateSession } from '@/lib/supabase/session';

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

// Every page except static files. If only part of the site has signed-in
// people (an /admin area, say), narrow this to those paths so public pages
// never wait on an auth check.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)',
  ],
};
