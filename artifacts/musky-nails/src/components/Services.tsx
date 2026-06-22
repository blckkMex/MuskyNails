import { useEffect, useRef } from 'react';
import type { Service } from '../store';

interface ServicesProps {
  services: Service[];
}

export default function Services({ services }: ServicesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [services]);

  return (
    <section id="services" style={{ padding: '5rem 2rem' }} ref={sectionRef}>
      <div className="reveal" style={{ textAlign: 'center' }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '.95rem', letterSpacing: '.18em', display: 'block', marginBottom: '.8rem' }}>What We Offer</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>Our Signature Services</h2>
        <p style={{ color: 'var(--muted)', maxWidth: '500px', lineHeight: 1.7, marginBottom: '3rem', marginInline: 'auto' }}>Crafted for every mood, every occasion, every version of you.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
        {services.map(s => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="reveal service-card-item" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '2rem', transition: 'all .3s', position: 'relative', overflow: 'hidden', cursor: 'default' }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'translateY(-4px)'; el.style.borderColor = 'var(--rose)'; el.style.boxShadow = '0 0 30px rgba(26,26,26,.08)'; }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.transform = 'none'; el.style.borderColor = 'var(--border)'; el.style.boxShadow = 'none'; }}>
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{service.icon}</div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', marginBottom: '.5rem' }}>{service.name}</div>
      <div style={{ color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.6, marginBottom: '1rem' }}>{service.desc}</div>
      <div style={{ color: 'var(--rose)', fontWeight: 500, fontSize: '1rem' }}>{service.price}</div>
    </div>
  );
}
