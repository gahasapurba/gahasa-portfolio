import type { ReactNode } from 'react';

interface ContactChannelProps {
  href: string;
  /** Buka di tab baru (semua kecuali mailto). */
  external?: boolean;
  icon: ReactNode;
  iconBackground: string;
  label: string;
  value: string;
  valueColor?: string;
}

export default function ContactChannel({ href, external = false, icon, iconBackground, label, value, valueColor }: ContactChannelProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'var(--text-main)', textDecoration: 'none', fontSize: '0.95rem' }}
    >
      <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: iconBackground, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-faint)' }}>{label}</div>
        <div style={valueColor ? { fontWeight: 600, color: valueColor } : { fontWeight: 600 }}>{value}</div>
      </div>
    </a>
  );
}
