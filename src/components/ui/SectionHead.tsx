import type { ReactNode } from 'react';

interface SectionHeadProps {
  id: string;
  title: string;
  children?: ReactNode;
}

/** Judul bagian bergaya eyebrow emas, dengan slot kanan (mis. tab). */
export default function SectionHead({ id, title, children }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2 id={id} className="eyebrow">
        {title}
      </h2>
      {children}
    </div>
  );
}
