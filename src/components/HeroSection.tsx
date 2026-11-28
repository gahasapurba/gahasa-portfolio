import { ArrowRight, FileText, MessageSquare } from 'lucide-react';
import { PERSONAL_DATA } from '../data/personalData';

export default function HeroSection() {
  return (
    <header id="top" className="container hero">
      <img className="avatar-ring hero-avatar" src={PERSONAL_DATA.avatar} alt={PERSONAL_DATA.fullName} width={76} height={76} />
      <p className="eyebrow">Software Engineer · Bank Mandiri</p>
      <h1>
        Engineering <em>reliable</em> banking systems <span className="dim">and the web tools teams actually use.</span>
      </h1>
      <p className="hero-lead">
        I'm {PERSONAL_DATA.fullName}, Assistant Manager in IT Wholesale Banking Development at PT Bank Mandiri (Persero) Tbk
        and a Cum Laude Software Engineering graduate of Institut Teknologi Del, based in {PERSONAL_DATA.location}.
      </p>
      <div className="actions">
        <a className="btn btn-gold" href="#projects">
          View projects <ArrowRight size={16} aria-hidden="true" />
        </a>
        <a className="btn" href={PERSONAL_DATA.resumeUrl} target="_blank" rel="noreferrer">
          <FileText size={16} aria-hidden="true" /> Download resume
        </a>
        <a className="btn" href={PERSONAL_DATA.whatsappLink} target="_blank" rel="noreferrer">
          <MessageSquare size={16} aria-hidden="true" /> WhatsApp
        </a>
      </div>
      <ul className="facts" aria-label="Highlights">
        {PERSONAL_DATA.stats.map((s) => (
          <li key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.highlight}</span>
          </li>
        ))}
      </ul>
    </header>
  );
}
