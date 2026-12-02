import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/env';

// Add every public page here. Leave out anything behind a sign-in.
const PATHS = ['/'];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return PATHS.map((path) => ({ url: `${base}${path}` }));
}
