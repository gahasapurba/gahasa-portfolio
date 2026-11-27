import { useState } from 'react';
import type { FormEvent } from 'react';
import { PERSONAL_DATA } from '../data/personalData';
import { Mail, CheckCircle2, MessageSquare, ExternalLink, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import type { ContactMessage } from '../lib/whatsapp';
import ContactChannel from './contact/ContactChannel';
import FormField from './contact/FormField';

export default function ContactFooter() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactMessage>({ name: '', email: '', message: '' });
  const waUrl = buildWhatsAppUrl(PERSONAL_DATA.whatsappNumber, formData);
  const setField = (field: keyof ContactMessage) => (value: string) => setFormData({ ...formData, [field]: value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Trigger UI success & open WhatsApp directly
    setSubmitted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#22c55e', '#38bdf8', '#f59e0b']
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer id="contact" style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-dark)', paddingTop: '5rem', paddingBottom: '3rem' }}>
      <div className="container">
        
        {/* Contact Header & Interactive Box */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          <div>
            <div className="section-tag">Let's Connect</div>
            <h2 className="section-title">Initiate Collaboration</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
              Whether you are looking to architect high-scale fintech systems, discuss enterprise wholesale banking innovations, or explore creative technology projects — feel free to reach out directly via WhatsApp or Email.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <ContactChannel
                href={PERSONAL_DATA.whatsappLink}
                external
                icon={<MessageSquare size={20} color="#22c55e" />}
                iconBackground="rgba(34, 197, 94, 0.15)"
                label="WhatsApp Direct"
                value={PERSONAL_DATA.whatsapp}
                valueColor="#22c55e"
              />
              <ContactChannel
                href={`mailto:${PERSONAL_DATA.email}`}
                icon={<Mail size={19} color="var(--gold-light)" />}
                iconBackground="var(--gold-glow)"
                label="Primary Email"
                value={PERSONAL_DATA.email}
              />
              <ContactChannel
                href={PERSONAL_DATA.linktree}
                external
                icon={<ExternalLink size={19} color="var(--cyan-accent)" />}
                iconBackground="var(--cyan-glow)"
                label="All Profiles & Social Hub"
                value="linktr.ee/gahasapurba"
              />
              <ContactChannel
                href={PERSONAL_DATA.resumeUrl}
                external
                icon={<FileText size={19} color="var(--text-main)" />}
                iconBackground="var(--border-subtle)"
                label="Curriculum Vitae"
                value="Download Resume (PDF)"
              />
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Send a Direct Message
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-faint)', marginBottom: '1.5rem' }}>
              Fill in your details below to directly connect via WhatsApp chat and record your inquiry.
            </p>

            {submitted ? (
              <div style={{ padding: '2rem', textAlign: 'center', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '12px' }}>
                <CheckCircle2 size={36} color="#22c55e" style={{ margin: '0 auto 0.75rem auto' }} />
                <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 700 }}>Connecting to WhatsApp...</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.35rem' }}>
                  A WhatsApp chat window has been opened with your pre-filled message. If it didn't open automatically, click the link below:
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}
                  >
                    <MessageSquare size={16} />
                    <span>Open WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                <FormField label="Your Name" type="text" name="name" value={formData.name} onChange={setField('name')} placeholder="e.g. Alex Morgan" />
                <FormField label="Your Email" type="email" name="email" value={formData.email} onChange={setField('email')} placeholder="alex@company.com" />
                <FormField label="Message" type="textarea" name="message" value={formData.message} onChange={setField('message')} placeholder="Hello Gahasa, let's discuss..." />

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)', color: '#fff', boxShadow: '0 4px 20px rgba(34, 197, 94, 0.35)' }}>
                  <MessageSquare size={16} />
                  <span>Send via WhatsApp Chat</span>
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Credits */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem', fontSize: '0.8rem', color: 'var(--text-faint)' }}>
          <div>
            &copy; {new Date().getFullYear()} {PERSONAL_DATA.fullName}. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <a href={PERSONAL_DATA.portfolio} style={{ color: 'var(--text-faint)', textDecoration: 'none' }}>gahasapurba.com</a>
            <span>&bull;</span>
            <a href={PERSONAL_DATA.linktree} target="_blank" rel="noreferrer" style={{ color: 'var(--text-faint)', textDecoration: 'none' }}>Linktree</a>
            <span>&bull;</span>
            <a href={PERSONAL_DATA.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-faint)', textDecoration: 'none' }}>GitHub</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
