import { useEffect, useRef } from 'react';

interface AboutProps {
  aboutText: string;
}

const STATS = [
  { id: 'stat1', num: '500+', label: 'Happy Clients' },
  { id: 'stat2', num: '3+', label: 'Years of Artistry' },
  { id: 'stat3', num: '20+', label: 'Nail Designs' },
  { id: 'stat4', num: '100%', label: 'Premium Products' },
];

export default function About({ aboutText }: AboutProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" style={{ padding: '5rem 2rem', background: 'var(--surface)' }} ref={sectionRef}>
      <div className="reveal about-inner"
        style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '.95rem', letterSpacing: '.18em', display: 'block', marginBottom: '.8rem' }}>Our Story</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>Love Your Nails</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>{aboutText}</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>Our certified technicians combine artistry with precision, using only premium, skin-safe products to ensure your nails not only look stunning but stay healthy.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {STATS.map(stat => (
            <div key={stat.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: 'var(--rose)' }}>{stat.num}</div>
              <div style={{ color: 'var(--muted)', fontSize: '.85rem', marginTop: '.3rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) { .about-inner { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </section>
  );
}
