interface FooterProps {
  siteName: string;
  tagline: string;
  wa: string;
  insta: string;
}

export default function Footer({ siteName, tagline, wa, insta }: FooterProps) {
  const parts = siteName.split(' ');
  const first = parts[0];
  const rest = parts.slice(1).join(' ') || 'Nails';

  return (
    <>
      <footer style={{ padding: '3rem 2rem', borderTop: '1px solid var(--border)' }}>
        <div className="footer-inner" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
          <div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: 'var(--rose)', letterSpacing: '.04em', display: 'block', marginBottom: '.8rem' }}>
              {first} <span style={{ color: 'var(--cream)' }}>{rest}</span>
            </span>
            <p style={{ color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.6 }}>{tagline}</p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {[
                { href: `https://www.instagram.com/${insta}`, icon: '📸' },
                { href: '#', icon: '📘' },
                { href: `https://wa.me/${wa}`, icon: '💬' },
              ].map(({ href, icon }) => (
                <a key={icon} href={href} target="_blank" rel="noreferrer"
                  style={{ width: '38px', height: '38px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', textDecoration: 'none', fontSize: '1rem', transition: 'all .3s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--rose)'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--rose)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--muted)'; }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--rose)', fontSize: '.8rem', letterSpacing: '.15em', marginBottom: '1rem' }}>NAVIGATE</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              {['services','gallery','reviews','about','booking'].map(id => (
                <li key={id}>
                  <a href={`#${id}`} style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '.9rem', transition: 'color .3s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--cream)'}
                    onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--muted)'}>
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--rose)', fontSize: '.8rem', letterSpacing: '.15em', marginBottom: '1rem' }}>HOURS</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.6rem', marginBottom: '1.5rem' }}>
              <li><span style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Mon–Sat: 10AM–8PM</span></li>
              <li><span style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Sun: 11AM–6PM</span></li>
            </ul>
            <h4 style={{ color: 'var(--rose)', fontSize: '.8rem', letterSpacing: '.15em', marginBottom: '1rem' }}>CONTACT</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
              <li><a href={`https://www.instagram.com/${insta}`} target="_blank" rel="noreferrer" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '.9rem' }}>@{insta}</a></li>
              <li><a href="tel:8735001988" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '.9rem' }}>📞 8735001988</a></li>
              <li><span style={{ color: 'var(--muted)', fontSize: '.9rem' }}>📍 Ahmedabad, Gujarat</span></li>
            </ul>
          </div>
        </div>
      </footer>
      <div style={{ textAlign: 'center', padding: '1.5rem 2rem', borderTop: '1px solid var(--border)', color: 'var(--muted)', fontSize: '.8rem' }}>
        © 2025 {siteName}. All rights reserved. Made with ♥
      </div>
      <style>{`
        @media (max-width: 768px) { .footer-inner { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
