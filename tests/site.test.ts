import { describe, expect, it } from 'vitest';
import { getActivePhones, getActiveSocials, getPrimaryPhone, site } from '../src/config/site';

describe('Site Config & Phone Handling', () => {
  it('returns the configured primary phone', () => {
    const primary = getPrimaryPhone();
    expect(primary.display).toBe('(888) 304-8808');
    expect(primary.e164).toBe('+18883048808');
    expect(primary.primary).toBe(true);
  });

  it('filters out empty phone lines and empty social URLs', () => {
    const phones = getActivePhones();
    expect(phones.length).toBeGreaterThanOrEqual(1);
    for (const p of phones) {
      expect(p.display.length).toBeGreaterThan(0);
      expect(p.e164.length).toBeGreaterThan(0);
    }

    const socials = getActiveSocials();
    for (const s of socials) {
      expect(s.url.length).toBeGreaterThan(0);
    }
  });

  it('keeps company email, holding-company structure, and bank config configured', () => {
    expect(site.email).toBe('360brokerllc@gmail.com');
    expect(Array.isArray(site.licenses)).toBe(true);
    expect(site.bank.name).toBe('PNC Bank');
    expect(site.bank.accountName).toBe('360 BROKER LLC');
    expect(site.bank.method).toBe('ACH');
  });
});
