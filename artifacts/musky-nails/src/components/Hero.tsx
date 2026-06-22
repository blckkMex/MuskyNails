interface HeroProps {
  eyebrow: string;
  title: string;
  sub: string;
}

export default function Hero({ eyebrow, title, sub }: HeroProps) {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const renderTitle = (t: string) => {
    const lastWord = t.match(/(\w[\w,.'!?]*\.?)$/)?.[1];
    if (!lastWord) return t;
    const before = t.slice(0, t.lastIndexOf(lastWord));
    return <>{before}<em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>{lastWord}</em></>;
  };

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%,rgba(26,26,26,.05) 0%,transparent 70%),radial-gradient(ellipse at 20% 80%,rgba(26,26,26,.03) 0%,transparent 60%)', zIndex: 0 }} />
      <div style={{ position: 'absolute', inset: 0, opacity: .04, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", zIndex: 0 }} />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '1.1rem', letterSpacing: '.15em', marginBottom: '1.2rem', animation: 'fadeUp .8s .3s forwards', opacity: 0 }}>
          {eyebrow}
        </p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(3rem,8vw,5.5rem)', lineHeight: 1.1, marginBottom: '1.5rem', animation: 'fadeUp .8s .5s forwards', opacity: 0 }}>
          {renderTitle(title)}
        </h1>
        <p style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2.5rem', animation: 'fadeUp .8s .7s forwards', opacity: 0 }}>
          {sub}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeUp .8s .9s forwards', opacity: 0 }}>
          <button onClick={() => scrollTo('services')}
            style={{ background: 'var(--rose)', color: 'var(--bg)', padding: '.8rem 2rem', borderRadius: '50px', border: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: '.95rem', fontWeight: 500, cursor: 'pointer', transition: 'all .3s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--mauve)'; (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--rose)'; (e.currentTarget as HTMLButtonElement).style.transform = 'none'; }}>
            Explore Services
          </button>
          <button onClick={() => scrollTo('gallery')}
            style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.8rem 2rem', borderRadius: '50px', fontFamily: "'DM Sans', sans-serif", fontSize: '.95rem', cursor: 'pointer', transition: 'all .3s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--rose)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--rose)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLButtonElement).style.color = 'var(--cream)'; }}>
            View Gallery
          </button>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite', color: 'var(--rose)', fontSize: '1.5rem', zIndex: 1 }}>↓</div>
    </section>
  );
}
