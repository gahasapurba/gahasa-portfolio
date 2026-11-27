import type { ReactNode } from 'react';

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  /** Warna gradasi tombol aktif: [awal, akhir]; warna awal juga dipakai untuk border. */
  gradient: [string, string];
  children: ReactNode;
}

export default function TabButton({ active, onClick, gradient, children }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className="btn"
      style={{
        padding: '0.6rem 1.25rem',
        borderRadius: '9999px',
        fontSize: '0.9rem',
        fontWeight: active ? 700 : 500,
        background: active ? `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` : 'var(--border-subtle)',
        color: active ? '#000' : 'var(--text-muted)',
        border: active ? `1px solid ${gradient[0]}` : '1px solid var(--border-subtle)'
      }}
    >
      {children}
    </button>
  );
}
