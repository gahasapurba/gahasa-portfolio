export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export function buildWhatsAppUrl(phoneNumber: string, { name, email, message }: ContactMessage): string {
  const text = `Halo Gahasa,\n\nSaya ${name} (${email}).\n\n${message}\n\n(Dikirim dari gahasapurba.com)`;
  return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(text)}`;
}
