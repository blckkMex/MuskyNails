import { useState } from 'react';
import type { Store, Service, GalleryItem, Review } from '../store';

interface AdminPanelProps {
  store: Store;
  onUpdate: (store: Store) => void;
  onToast: (msg: string) => void;
}

type Tab = 'services' | 'gallery' | 'reviews' | 'content' | 'theme';

export default function AdminPanel({ store, onUpdate, onToast }: AdminPanelProps) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('services');

  const [svcName, setSvcName] = useState('');
  const [svcPrice, setSvcPrice] = useState('');
  const [svcDesc, setSvcDesc] = useState('');
  const [svcIcon, setSvcIcon] = useState('');

  const [galUrl, setGalUrl] = useState('');
  const [galCaption, setGalCaption] = useState('');

  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');

  const [editEyebrow, setEditEyebrow] = useState(store.content.eyebrow);
  const [editTitle, setEditTitle] = useState(store.content.title);
  const [editSub, setEditSub] = useState(store.content.sub);
  const [editAbout, setEditAbout] = useState(store.content.about);
  const [editFooter, setEditFooter] = useState(store.content.footer);
  const [editWa, setEditWa] = useState(store.content.wa);
  const [editInsta, setEditInsta] = useState(store.content.insta);

  const [colorRose, setColorRose] = useState(store.theme.rose);
  const [colorMauve, setColorMauve] = useState(store.theme.mauve);
  const [colorBg, setColorBg] = useState(store.theme.bg);
  const [colorCream, setColorCream] = useState(store.theme.cream);
  const [siteName, setSiteName] = useState(store.theme.siteName);

  const liveColor = (v: string, val: string) => {
    document.documentElement.style.setProperty(v, val);
  };

  const addService = () => {
    if (!svcName.trim() || !svcPrice.trim()) { onToast('Please fill service name and price'); return; }
    const updated = { ...store, services: [...store.services, { id: Date.now(), name: svcName, price: svcPrice, desc: svcDesc, icon: svcIcon || '💅' }] };
    onUpdate(updated); setSvcName(''); setSvcPrice(''); setSvcDesc(''); setSvcIcon('');
    onToast('Service added ✓');
  };

  const deleteService = (id: number) => { onUpdate({ ...store, services: store.services.filter(s => s.id !== id) }); onToast('Service removed'); };

  const addGallery = () => {
    if (!galUrl.trim()) { onToast('Please enter an image URL'); return; }
    onUpdate({ ...store, gallery: [...store.gallery, { id: Date.now(), url: galUrl, caption: galCaption }] });
    setGalUrl(''); setGalCaption(''); onToast('Photo added ✓');
  };

  const deleteGallery = (id: number) => { onUpdate({ ...store, gallery: store.gallery.filter(i => i.id !== id) }); onToast('Photo removed'); };

  const addReview = () => {
    if (!revName.trim() || !revText.trim()) { onToast('Please fill name and review'); return; }
    onUpdate({ ...store, reviews: [...store.reviews, { id: Date.now(), name: revName, rating: revRating, text: revText }] });
    setRevName(''); setRevText(''); onToast('Review added ✓');
  };

  const deleteReview = (id: number) => { onUpdate({ ...store, reviews: store.reviews.filter(r => r.id !== id) }); onToast('Review removed'); };

  const saveContent = () => {
    onUpdate({ ...store, content: { eyebrow: editEyebrow, title: editTitle, sub: editSub, about: editAbout, footer: editFooter, wa: editWa, insta: editInsta } });
    onToast('Content saved ✓');
  };

  const saveTheme = () => {
    const theme = { rose: colorRose, mauve: colorMauve, bg: colorBg, cream: colorCream, siteName };
    document.documentElement.style.setProperty('--rose', colorRose);
    document.documentElement.style.setProperty('--mauve', colorMauve);
    document.documentElement.style.setProperty('--bg', colorBg);
    document.documentElement.style.setProperty('--cream', colorCream);
    onUpdate({ ...store, theme }); onToast('Theme applied ✓');
  };

  const resetTheme = () => {
    const t = { rose: '#1A1A1A', mauve: '#4D4D4D', bg: '#FAFAF8', cream: '#1A1A1A', siteName: 'Musky Nails' };
    document.documentElement.style.setProperty('--rose', t.rose);
    document.documentElement.style.setProperty('--mauve', t.mauve);
    document.documentElement.style.setProperty('--bg', t.bg);
    document.documentElement.style.setProperty('--cream', t.cream);
    setColorRose(t.rose); setColorMauve(t.mauve); setColorBg(t.bg); setColorCream(t.cream); setSiteName(t.siteName);
    onUpdate({ ...store, theme: t }); onToast('Theme reset ✓');
  };

  const inputStyle: React.CSSProperties = { background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.7rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', width: '100%' };
  const labelStyle: React.CSSProperties = { fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.08em', display: 'block', marginBottom: '.4rem' };

  const TABS: Tab[] = ['services', 'gallery', 'reviews', 'content', 'theme'];

  return (
    <>
      <button onClick={() => setOpen(true)} title="Admin Panel"
        style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '52px', height: '52px', background: 'var(--rose)', border: 'none', borderRadius: '50%', color: 'var(--bg)', fontSize: '1.3rem', cursor: 'pointer', zIndex: 900, boxShadow: '0 4px 20px rgba(26,26,26,.25)', transition: 'all .3s' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--mauve)'; (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--rose)'; (e.currentTarget as HTMLButtonElement).style.transform = 'none'; }}>
        ⚙️
      </button>

      {open && (
        <div style={{ display: 'flex', position: 'fixed', inset: 0, background: 'rgba(0,0,0,.7)', zIndex: 1100, alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '20px', width: 'min(700px,95vw)', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem' }}>⚙️ Admin Panel</h2>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ display: 'flex', gap: '.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              {TABS.map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ padding: '.5rem 1.2rem', borderRadius: '50px', border: '1px solid var(--border)', background: tab === t ? 'var(--rose)' : 'none', color: tab === t ? 'var(--bg)' : 'var(--muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '.85rem', cursor: 'pointer', transition: 'all .3s' }}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>

            {tab === 'services' && (
              <div>
                <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Playfair Display', serif" }}>Manage Services</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="admin-two-col">
                  <div><label style={labelStyle}>SERVICE NAME</label><input value={svcName} onChange={e => setSvcName(e.target.value)} placeholder="e.g. Gel Manicure" style={inputStyle} /></div>
                  <div><label style={labelStyle}>PRICE</label><input value={svcPrice} onChange={e => setSvcPrice(e.target.value)} placeholder="e.g. ₹799" style={inputStyle} /></div>
                </div>
                <div style={{ marginTop: '1rem' }}><label style={labelStyle}>DESCRIPTION</label><textarea value={svcDesc} onChange={e => setSvcDesc(e.target.value)} placeholder="Short description..." style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} /></div>
                <div style={{ marginTop: '1rem' }}><label style={labelStyle}>ICON (emoji)</label><input value={svcIcon} onChange={e => setSvcIcon(e.target.value)} placeholder="e.g. 💅" style={inputStyle} /></div>
                <button onClick={addService} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer' }}>+ Add Service</button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem', marginTop: '1.5rem' }}>
                  {store.services.map(s => (
                    <div key={s.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                      <div><strong style={{ display: 'block' }}>{s.icon} {s.name}</strong><small style={{ color: 'var(--muted)', fontSize: '.8rem' }}>{s.price} — {s.desc}</small></div>
                      <button onClick={() => deleteService(s.id)} style={{ padding: '.5rem 1rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.85rem', cursor: 'pointer' }}>Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'gallery' && (
              <div>
                <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Playfair Display', serif" }}>Manage Gallery</h3>
                <div><label style={labelStyle}>IMAGE URL</label><input value={galUrl} onChange={e => setGalUrl(e.target.value)} placeholder="https://..." style={inputStyle} /></div>
                <div style={{ marginTop: '1rem' }}><label style={labelStyle}>CAPTION (optional)</label><input value={galCaption} onChange={e => setGalCaption(e.target.value)} placeholder="e.g. Summer Ombre Set" style={inputStyle} /></div>
                <button onClick={addGallery} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer' }}>+ Add Photo</button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem', marginTop: '1.5rem' }}>
                  {store.gallery.map(i => (
                    <div key={i.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img src={i.url} style={{ maxHeight: '60px', borderRadius: '6px', objectFit: 'cover' }} onError={e => (e.currentTarget.style.display = 'none')} />
                        <strong>{i.caption || 'Untitled'}</strong>
                      </div>
                      <button onClick={() => deleteGallery(i.id)} style={{ padding: '.5rem 1rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.85rem', cursor: 'pointer' }}>Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'reviews' && (
              <div>
                <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Playfair Display', serif" }}>Manage Reviews</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="admin-two-col">
                  <div><label style={labelStyle}>CLIENT NAME</label><input value={revName} onChange={e => setRevName(e.target.value)} placeholder="e.g. Priya S." style={inputStyle} /></div>
                  <div><label style={labelStyle}>RATING</label>
                    <select value={revRating} onChange={e => setRevRating(Number(e.target.value))} style={inputStyle}>
                      <option value={5}>⭐⭐⭐⭐⭐</option>
                      <option value={4}>⭐⭐⭐⭐</option>
                      <option value={3}>⭐⭐⭐</option>
                    </select>
                  </div>
                </div>
                <div style={{ marginTop: '1rem' }}><label style={labelStyle}>REVIEW TEXT</label><textarea value={revText} onChange={e => setRevText(e.target.value)} placeholder="Write or paste the review..." style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} /></div>
                <button onClick={addReview} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer' }}>+ Add Review</button>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem', marginTop: '1.5rem' }}>
                  {store.reviews.map(r => (
                    <div key={r.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                      <div><strong style={{ display: 'block' }}>{r.name} {'⭐'.repeat(r.rating)}</strong><small style={{ color: 'var(--muted)', fontSize: '.8rem' }}>{r.text.slice(0, 60)}...</small></div>
                      <button onClick={() => deleteReview(r.id)} style={{ padding: '.5rem 1rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.85rem', cursor: 'pointer' }}>Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'content' && (
              <div>
                <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Playfair Display', serif" }}>Edit Content</h3>
                {[
                  ['HERO EYEBROW TEXT', editEyebrow, setEditEyebrow, false],
                  ['HERO HEADLINE', editTitle, setEditTitle, false],
                  ['HERO SUBTITLE', editSub, setEditSub, true],
                  ['ABOUT SECTION TEXT', editAbout, setEditAbout, true],
                  ['FOOTER TAGLINE', editFooter, setEditFooter, false],
                  ['WHATSAPP NUMBER', editWa, setEditWa, false],
                  ['INSTAGRAM HANDLE', editInsta, setEditInsta, false],
                ].map(([label, val, setter, isArea]) => (
                  <div key={label as string} style={{ marginBottom: '1rem' }}>
                    <label style={labelStyle}>{label as string}</label>
                    {isArea
                      ? <textarea value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)} style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} />
                      : <input value={val as string} onChange={e => (setter as (v: string) => void)(e.target.value)} style={inputStyle} />
                    }
                  </div>
                ))}
                <button onClick={saveContent} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer' }}>Save Content</button>
              </div>
            )}

            {tab === 'theme' && (
              <div>
                <h3 style={{ marginBottom: '1.2rem', fontFamily: "'Playfair Display', serif" }}>Customize Theme</h3>
                {[
                  ['ACCENT COLOR', '--rose', colorRose, setColorRose, 'Primary accent — buttons, prices, highlights'],
                  ['SECONDARY COLOR', '--mauve', colorMauve, setColorMauve, 'Hover states, secondary accents'],
                  ['BACKGROUND COLOR', '--bg', colorBg, setColorBg, 'Main background'],
                  ['TEXT COLOR', '--cream', colorCream, setColorCream, 'Primary text'],
                ].map(([label, cssVar, val, setter, hint]) => (
                  <div key={cssVar as string} style={{ marginBottom: '1rem' }}>
                    <label style={labelStyle}>{label as string}</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <input type="color" value={val as string} onChange={e => { (setter as (v: string) => void)(e.target.value); liveColor(cssVar as string, e.target.value); }} style={{ width: '40px', height: '40px', borderRadius: '8px', border: '2px solid var(--border)', cursor: 'pointer' }} />
                      <span style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{hint as string}</span>
                    </div>
                  </div>
                ))}
                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>SITE NAME</label>
                  <input value={siteName} onChange={e => setSiteName(e.target.value)} style={inputStyle} />
                </div>
                <button onClick={saveTheme} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer', marginRight: '.5rem' }}>Apply Theme</button>
                <button onClick={resetTheme} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer' }}>Reset to Default</button>
              </div>
            )}
          </div>
          <style>{`@media (max-width: 600px) { .admin-two-col { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      )}
    </>
  );
}
