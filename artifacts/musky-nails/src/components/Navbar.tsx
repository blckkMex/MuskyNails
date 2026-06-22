import { useState, useEffect } from 'react';

interface NavbarProps {
  siteName: string;
}

export default function Navbar({ siteName }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const parts = siteName.split(' ');
  const first = parts[0];
  const rest = parts.slice(1).join(' ') || 'Nails';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '1rem 2rem', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', transition: 'all .4s',
        background: scrolled ? 'rgba(250,250,248,.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: 'var(--rose)', letterSpacing: '.04em', cursor: 'pointer' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {first} <span style={{ color: 'var(--cream)' }}>{rest}</span>
        </div>
        <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }} className="nav-links-desktop">
          {['services','gallery','reviews','about','booking'].map(id => (
            <li key={id}>
              <a onClick={() => scrollTo(id)} style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '.9rem', letterSpacing: '.05em', cursor: 'pointer', transition: 'color .3s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--rose)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <button onClick={() => scrollTo('booking')} className="nav-cta-btn"
          style={{ background: 'transparent', border: '1px solid var(--rose)', color: 'var(--rose)', padding: '.5rem 1.2rem', borderRadius: '50px', fontFamily: "'DM Sans', sans-serif", fontSize: '.85rem', cursor: 'pointer', transition: 'all .3s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--rose)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--bg)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--rose)'; }}>
          Book Appointment
        </button>
        <button onClick={() => setMobileOpen(true)} className="hamburger-btn"
          style={{ display: 'none', flexDirection: 'column', gap: '5px', cursor: 'pointer', background: 'none', border: 'none' }}>
          <span style={{ width: '24px', height: '2px', background: 'var(--cream)', display: 'block' }} />
          <span style={{ width: '24px', height: '2px', background: 'var(--cream)', display: 'block' }} />
          <span style={{ width: '24px', height: '2px', background: 'var(--cream)', display: 'block' }} />
        </button>
      </nav>

      {mobileOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--bg)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
          <button onClick={() => setMobileOpen(false)} style={{ position: 'absolute', top: '1.5rem', right: '2rem', background: 'none', border: 'none', color: 'var(--cream)', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
          {['Services','Gallery','Reviews','About','Book Now'].map((label, i) => (
            <a key={label} onClick={() => scrollTo(['services','gallery','reviews','about','booking'][i])}
              style={{ color: 'var(--cream)', textDecoration: 'none', fontSize: '1.5rem', fontFamily: "'Playfair Display', serif", cursor: 'pointer' }}>
              {label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-cta-btn { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
