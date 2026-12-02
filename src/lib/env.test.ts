import { afterEach, describe, expect, it, vi } from 'vitest';

import { requireEnv, siteUrl } from './env';

describe('requireEnv', () => {
  it('returns a value that is set', () => {
    expect(requireEnv('X', 'value')).toBe('value');
  });

  it('throws with the variable name when the value is missing or blank', () => {
    expect(() => requireEnv('MY_VAR', undefined)).toThrow(/MY_VAR/);
    expect(() => requireEnv('MY_VAR', '  ')).toThrow(/MY_VAR/);
  });
});

describe('siteUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('drops trailing slashes', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com/');
    expect(siteUrl()).toBe('https://example.com');
  });
});
