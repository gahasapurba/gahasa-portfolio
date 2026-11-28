import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { CheckCircle2, ExternalLink, FileText, Mail, MessageSquare } from 'lucide-react';
import { PERSONAL_DATA } from '../data/personalData';
import { celebrate } from '../lib/motion';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import type { ContactMessage } from '../lib/whatsapp';
import FormField from './contact/FormField';

interface Channel {
  href: string;
  external: boolean;
  icon: ReactNode;
  label: string;
  value: string;
}

const CHANNELS: Channel[] = [
  { href: PERSONAL_DATA.whatsappLink, external: true, icon: <MessageSquare size={18} />, label: 'WhatsApp', value: PERSONAL_DATA.whatsapp },
  { href: `mailto:${PERSONAL_DATA.email}`, external: false, icon: <Mail size={18} />, label: 'Email', value: PERSONAL_DATA.email },
  { href: PERSONAL_DATA.linkedin, external: true, icon: <ExternalLink size={18} />, label: 'LinkedIn', value: 'linkedin.com/in/gahasapurba' },
  { href: PERSONAL_DATA.linktree, external: true, icon: <ExternalLink size={18} />, label: 'All profiles', value: 'linktr.ee/gahasapurba' },
  { href: PERSONAL_DATA.resumeUrl, external: true, icon: <FileText size={18} />, label: 'Curriculum vitae', value: 'Download resume (PDF)' },
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<ContactMessage>({ name: '', email: '', message: '' });
  const waUrl = buildWhatsAppUrl(PERSONAL_DATA.whatsappNumber, form);
  const setField = (field: keyof ContactMessage) => (value: string) => setForm({ ...form, [field]: value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    celebrate({ origin: { y: 0.8 } });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
      <section id="contact" className="container section" aria-labelledby="contact-title">
        <div className="contact-head">
          <h2 id="contact-title">
            Let's build something <em>reliable</em>.
          </h2>
          <div className="actions">
            <a className="btn btn-gold" href={PERSONAL_DATA.whatsappLink} target="_blank" rel="noreferrer">
              <MessageSquare size={16} aria-hidden="true" /> WhatsApp
            </a>
            <a className="btn" href={`mailto:${PERSONAL_DATA.email}`}>
              <Mail size={16} aria-hidden="true" /> Email
            </a>
          </div>
        </div>

        <div className="contact-grid">
          <ul className="channels">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <a className="channel" href={c.href} target={c.external ? '_blank' : undefined} rel={c.external ? 'noreferrer' : undefined}>
                  <span className="channel-icon" aria-hidden="true">
                    {c.icon}
                  </span>
                  <span>
                    <small>{c.label}</small>
                    <strong>{c.value}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="form-card">
            <h3>Send a message</h3>
            <p>Your message opens in WhatsApp, ready to send.</p>
            {submitted ? (
              <div className="form-success" role="status">
                <CheckCircle2 size={32} color="var(--gold)" aria-hidden="true" style={{ margin: '0 auto' }} />
                <h4>WhatsApp is opening…</h4>
                <p>If the chat did not open, use the button below.</p>
                <a className="btn btn-gold" href={waUrl} target="_blank" rel="noreferrer">
                  <MessageSquare size={16} aria-hidden="true" /> Open WhatsApp chat
                </a>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit}>
                <FormField label="Your name" type="text" name="name" autoComplete="name" maxLength={100} value={form.name} onChange={setField('name')} placeholder="e.g. Alex Morgan" />
                <FormField label="Your email" type="email" name="email" autoComplete="email" maxLength={150} value={form.email} onChange={setField('email')} placeholder="alex@company.com" />
                <FormField label="Message" type="textarea" name="message" maxLength={1500} value={form.message} onChange={setField('message')} placeholder="Hello Gahasa, let's discuss…" />
                <button type="submit" className="btn btn-gold">
                  <MessageSquare size={16} aria-hidden="true" /> Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
        © {new Date().getFullYear()} {PERSONAL_DATA.fullName}
        </span>
        <ul className="footer-links">
        <li>
          <a href={PERSONAL_DATA.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </li>
        <li>
          <a href={PERSONAL_DATA.github} target="_blank" rel="noreferrer">GitHub</a>
        </li>
        <li>
          <a href={PERSONAL_DATA.linktree} target="_blank" rel="noreferrer">Linktree</a>
        </li>
        </ul>
      </div>
    </footer>
  );
}
