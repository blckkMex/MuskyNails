import { useEffect, useRef } from 'react';
import type { GalleryItem } from '../store';

interface GalleryProps {
  items: GalleryItem[];
}

export default function Gallery({ items }: GalleryProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  return (
    <section id="gallery" style={{ padding: '5rem 2rem', background: 'var(--surface)' }} ref={sectionRef}>
      <div className="reveal" style={{ textAlign: 'center' }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '.95rem', letterSpacing: '.18em', display: 'block', marginBottom: '.8rem' }}>Our Work</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>The Gallery</h2>
        <p style={{ color: 'var(--muted)', maxWidth: '500px', lineHeight: 1.7, marginBottom: '3rem', marginInline: 'auto' }}>A glimpse into the art we create, one nail at a time.</p>
      </div>
      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)', maxWidth: '400px', margin: '0 auto' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📸</div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', marginBottom: '.5rem', color: 'var(--cream)' }}>Your photos will shine here</p>
          <p style={{ fontSize: '.9rem', lineHeight: 1.6 }}>Use the ⚙️ Admin Panel to add your nail art photos.</p>
        </div>
      ) : (
        <div style={{ columns: 3, gap: '1rem', maxWidth: '1100px', margin: '0 auto' }} className="gallery-columns">
          {items.map(item => (
            <div key={item.id} className="reveal" style={{ breakInside: 'avoid', marginBottom: '1rem', position: 'relative', overflow: 'hidden', borderRadius: '12px', cursor: 'pointer' }}>
              <img src={item.url} alt={item.caption} loading="lazy"
                onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://placehold.co/400x300/F0EFEB/1A1A1A?text=Nail+Art'; }}
                style={{ width: '100%', display: 'block', transition: 'transform .4s' }}
                onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'}
                onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
              />
            </div>
          ))}
        </div>
      )}
      <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
        <button onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
          style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.8rem 2rem', borderRadius: '50px', fontFamily: "'DM Sans', sans-serif", fontSize: '.95rem', cursor: 'pointer', transition: 'all .3s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--rose)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--rose)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--cream)'; }}>
          Book Your Look →
        </button>
      </div>
      <style>{`
        @media (max-width: 768px) { .gallery-columns { columns: 2 !important; } }
        @media (max-width: 480px) { .gallery-columns { columns: 1 !important; } }
      `}</style>
    </section>
  );
}
