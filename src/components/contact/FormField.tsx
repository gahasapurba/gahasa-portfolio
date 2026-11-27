import type { CSSProperties } from 'react';

const LABEL_STYLE: CSSProperties = { display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' };

const CONTROL_STYLE: CSSProperties = {
  width: '100%',
  padding: '0.75rem 1rem',
  background: 'var(--input-bg)',
  border: '1px solid var(--border-subtle)',
  borderRadius: '8px',
  color: 'var(--text-main)',
  fontFamily: 'inherit'
};

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  /** 'textarea' untuk pesan; selain itu tipe <input>. */
  type: 'text' | 'email' | 'textarea';
}

export default function FormField({ label, name, value, onChange, placeholder, type }: FormFieldProps) {
  return (
    <div>
      <label style={LABEL_STYLE}>{label}</label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          rows={4}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ ...CONTROL_STYLE, resize: 'none' }}
        />
      ) : (
        <input
          type={type}
          name={name}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={CONTROL_STYLE}
        />
      )}
    </div>
  );
}
