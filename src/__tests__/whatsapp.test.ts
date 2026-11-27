import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl } from '../lib/whatsapp';

describe('buildWhatsAppUrl', () => {
  it('menyusun pesan dan meng-encode karakter khusus', () => {
    const url = buildWhatsAppUrl('628116120030', { name: 'Budi & Ani', email: 'b@x.co', message: 'Halo?\nBaris 2' });
    const parsed = new URL(url);
    expect(parsed.origin + parsed.pathname).toBe('https://api.whatsapp.com/send');
    expect(parsed.searchParams.get('phone')).toBe('628116120030');
    expect(parsed.searchParams.get('text')).toBe('Halo Gahasa,\n\nSaya Budi & Ani (b@x.co).\n\nHalo?\nBaris 2\n\n(Dikirim dari gahasapurba.com)');
  });
});
