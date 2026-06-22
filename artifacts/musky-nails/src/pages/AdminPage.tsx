import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { isAuthenticated, logout, setAdminPassword, getAdminPassword } from '../auth';
import { loadStore, saveStore } from '../store';
import type { Store } from '../store';
import Toast from '../components/Toast';

type Tab = 'services' | 'gallery' | 'reviews' | 'content' | 'theme' | 'security';

export default function AdminPage() {
  const [, navigate] = useLocation();
  const [store, setStore] = useState<Store>(loadStore);
  const [tab, setTab] = useState<Tab>('services');
  const [toastMsg, setToastMsg] = useState('');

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

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/admin');
    }
  }, []);

  const handleUpdate = (updated: Store) => {
    setStore(updated);
    saveStore(updated);
  };

  const toast = (msg: string) => setToastMsg(msg);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const addService = () => {
    if (!svcName.trim() || !svcPrice.trim()) { toast('Please fill service name and price'); return; }
    handleUpdate({ ...store, services: [...store.services, { id: Date.now(), name: svcName, price: svcPrice, desc: svcDesc, icon: svcIcon || '💅' }] });
    setSvcName(''); setSvcPrice(''); setSvcDesc(''); setSvcIcon('');
    toast('Service added ✓');
  };

  const deleteService = (id: number) => { handleUpdate({ ...store, services: store.services.filter(s => s.id !== id) }); toast('Service removed'); };

  const addGallery = () => {
    if (!galUrl.trim()) { toast('Please enter an image URL'); return; }
    handleUpdate({ ...store, gallery: [...store.gallery, { id: Date.now(), url: galUrl, caption: galCaption }] });
    setGalUrl(''); setGalCaption('');
    toast('Photo added ✓');
  };

  const deleteGallery = (id: number) => { handleUpdate({ ...store, gallery: store.gallery.filter(i => i.id !== id) }); toast('Photo removed'); };

  const addReview = () => {
    if (!revName.trim() || !revText.trim()) { toast('Please fill name and review'); return; }
    handleUpdate({ ...store, reviews: [...store.reviews, { id: Date.now(), name: revName, rating: revRating, text: revText }] });
    setRevName(''); setRevText('');
    toast('Review added ✓');
  };

  const deleteReview = (id: number) => { handleUpdate({ ...store, reviews: store.reviews.filter(r => r.id !== id) }); toast('Review removed'); };

  const saveContent = () => {
    handleUpdate({ ...store, content: { eyebrow: editEyebrow, title: editTitle, sub: editSub, about: editAbout, footer: editFooter, wa: editWa, insta: editInsta } });
    toast('Content saved ✓');
  };

  const saveTheme = () => {
    handleUpdate({ ...store, theme: { rose: colorRose, mauve: colorMauve, bg: colorBg, cream: colorCream, siteName } });
    toast('Theme saved ✓');
  };

  const resetTheme = () => {
    const t = { rose: '#1A1A1A', mauve: '#4D4D4D', bg: '#FAFAF8', cream: '#1A1A1A', siteName: 'Musky Nails' };
    setColorRose(t.rose); setColorMauve(t.mauve); setColorBg(t.bg); setColorCream(t.cream); setSiteName(t.siteName);
    handleUpdate({ ...store, theme: t });
    toast('Theme reset ✓');
  };

  const changePassword = () => {
    if (currentPw !== getAdminPassword()) { toast('Current password is incorrect'); return; }
    if (!newPw.trim() || newPw.length < 6) { toast('New password must be at least 6 characters'); return; }
    if (newPw !== confirmPw) { toast('Passwords do not match'); return; }
    setAdminPassword(newPw);
    setCurrentPw(''); setNewPw(''); setConfirmPw('');
    toast('Password changed ✓');
  };

  const inputStyle: React.CSSProperties = { background: '#fff', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.7rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', width: '100%' };
  const labelStyle: React.CSSProperties = { fontSize: '.75rem', color: 'var(--muted)', letterSpacing: '.1em', display: 'block', marginBottom: '.4rem', textTransform: 'uppercase' };

  const TABS: { key: Tab; label: string }[] = [
    { key: 'services', label: 'Services' },
    { key: 'gallery', label: 'Gallery' },
    { key: 'reviews', label: 'Reviews' },
    { key: 'content', label: 'Content' },
    { key: 'theme', label: 'Theme' },
    { key: 'security', label: 'Security' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Top bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(250,250,248,.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border)', padding: '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a href="/" style={{ color: 'var(--muted)', fontSize: '.85rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '.4rem', transition: 'color .3s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--rose)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
            ← Site
          </a>
          <span style={{ color: 'var(--border)' }}>|</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', color: 'var(--rose)' }}>Admin Panel</span>
        </div>
        <button onClick={handleLogout}
          style={{ padding: '.45rem 1.2rem', borderRadius: '50px', border: '1px solid var(--border)', background: 'transparent', color: 'var(--muted)', fontSize: '.85rem', cursor: 'pointer', transition: 'all .3s' }}
          onMouseEnter={e => { (e.currentTarget.style.borderColor = '#c0392b'); (e.currentTarget.style.color = '#c0392b'); }}
          onMouseLeave={e => { (e.currentTarget.style.borderColor = 'var(--border)'); (e.currentTarget.style.color = 'var(--muted)'); }}>
          Sign Out
        </button>
      </div>

      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {/* Tab bar */}
        <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ padding: '.5rem 1.2rem', borderRadius: '50px', border: '1px solid var(--border)', background: tab === t.key ? 'var(--rose)' : 'transparent', color: tab === t.key ? 'var(--bg)' : 'var(--muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '.85rem', cursor: 'pointer', transition: 'all .3s' }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '2rem' }}>

          {/* ── SERVICES ── */}
          {tab === 'services' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>Manage Services</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="admin-two-col">
                <div><label style={labelStyle}>Service Name</label><input value={svcName} onChange={e => setSvcName(e.target.value)} placeholder="e.g. Gel Manicure" style={inputStyle} /></div>
                <div><label style={labelStyle}>Price</label><input value={svcPrice} onChange={e => setSvcPrice(e.target.value)} placeholder="e.g. ₹799" style={inputStyle} /></div>
              </div>
              <div style={{ marginTop: '1rem' }}><label style={labelStyle}>Description</label><textarea value={svcDesc} onChange={e => setSvcDesc(e.target.value)} placeholder="Short description..." style={{ ...inputStyle, minHeight: '70px', resize: 'vertical' }} /></div>
              <div style={{ marginTop: '1rem' }}><label style={labelStyle}>Icon (emoji)</label><input value={svcIcon} onChange={e => setSvcIcon(e.target.value)} placeholder="e.g. 💅" style={inputStyle} /></div>
              <button onClick={addService} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer' }}>+ Add Service</button>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
                {store.services.map(s => (
                  <div key={s.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div><strong>{s.icon} {s.name}</strong><br /><small style={{ color: 'var(--muted)' }}>{s.price} — {s.desc}</small></div>
                    <button onClick={() => deleteService(s.id)} style={{ padding: '.4rem .9rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.82rem', cursor: 'pointer' }}>Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── GALLERY ── */}
          {tab === 'gallery' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>Manage Gallery</h2>
              <div><label style={labelStyle}>Image URL</label><input value={galUrl} onChange={e => setGalUrl(e.target.value)} placeholder="https://..." style={inputStyle} /></div>
              <div style={{ marginTop: '1rem' }}><label style={labelStyle}>Caption (optional)</label><input value={galCaption} onChange={e => setGalCaption(e.target.value)} placeholder="e.g. Summer Ombre Set" style={inputStyle} /></div>
              <button onClick={addGallery} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer' }}>+ Add Photo</button>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
                {store.gallery.length === 0 && <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>No photos yet. Add an image URL above.</p>}
                {store.gallery.map(i => (
                  <div key={i.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <img src={i.url} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} onError={e => (e.currentTarget.style.display = 'none')} alt={i.caption} />
                      <strong>{i.caption || 'Untitled'}</strong>
                    </div>
                    <button onClick={() => deleteGallery(i.id)} style={{ padding: '.4rem .9rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.82rem', cursor: 'pointer' }}>Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── REVIEWS ── */}
          {tab === 'reviews' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>Manage Reviews</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="admin-two-col">
                <div><label style={labelStyle}>Client Name</label><input value={revName} onChange={e => setRevName(e.target.value)} placeholder="e.g. Priya S." style={inputStyle} /></div>
                <div><label style={labelStyle}>Rating</label>
                  <select value={revRating} onChange={e => setRevRating(Number(e.target.value))} style={inputStyle}>
                    <option value={5}>⭐⭐⭐⭐⭐</option>
                    <option value={4}>⭐⭐⭐⭐</option>
                    <option value={3}>⭐⭐⭐</option>
                  </select>
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}><label style={labelStyle}>Review Text</label><textarea value={revText} onChange={e => setRevText(e.target.value)} placeholder="Write or paste the review..." style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} /></div>
              <button onClick={addReview} style={{ marginTop: '1rem', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer' }}>+ Add Review</button>
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
                {store.reviews.map(r => (
                  <div key={r.id} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '10px', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div><strong>{r.name} {'⭐'.repeat(r.rating)}</strong><br /><small style={{ color: 'var(--muted)' }}>{r.text.slice(0, 80)}...</small></div>
                    <button onClick={() => deleteReview(r.id)} style={{ padding: '.4rem .9rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.82rem', cursor: 'pointer' }}>Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── CONTENT ── */}
          {tab === 'content' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>Edit Content</h2>
              {([
                ['Hero Eyebrow Text', editEyebrow, setEditEyebrow, false],
                ['Hero Headline', editTitle, setEditTitle, false],
                ['Hero Subtitle', editSub, setEditSub, true],
                ['About Section Text', editAbout, setEditAbout, true],
                ['Footer Tagline', editFooter, setEditFooter, false],
                ['WhatsApp Number', editWa, setEditWa, false],
                ['Instagram Handle', editInsta, setEditInsta, false],
              ] as [string, string, (v: string) => void, boolean][]).map(([label, val, setter, isArea]) => (
                <div key={label} style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>{label}</label>
                  {isArea
                    ? <textarea value={val} onChange={e => setter(e.target.value)} style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }} />
                    : <input value={val} onChange={e => setter(e.target.value)} style={inputStyle} />
                  }
                </div>
              ))}
              <button onClick={saveContent} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer' }}>Save Content</button>
            </div>
          )}

          {/* ── THEME ── */}
          {tab === 'theme' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.5rem' }}>Customize Theme</h2>
              {([
                ['Accent Color', '--rose', colorRose, setColorRose, 'Buttons, prices, highlights'],
                ['Secondary Color', '--mauve', colorMauve, setColorMauve, 'Hover states, secondary accents'],
                ['Background Color', '--bg', colorBg, setColorBg, 'Main page background'],
                ['Text Color', '--cream', colorCream, setColorCream, 'Primary body text'],
              ] as [string, string, string, (v: string) => void, string][]).map(([label, cssVar, val, setter, hint]) => (
                <div key={cssVar} style={{ marginBottom: '1.2rem' }}>
                  <label style={labelStyle}>{label}</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <input type="color" value={val} onChange={e => { setter(e.target.value); document.documentElement.style.setProperty(cssVar, e.target.value); }}
                      style={{ width: '44px', height: '44px', borderRadius: '8px', border: '2px solid var(--border)', cursor: 'pointer', padding: '2px' }} />
                    <span style={{ color: 'var(--muted)', fontSize: '.85rem' }}>{hint}</span>
                  </div>
                </div>
              ))}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={labelStyle}>Site Name</label>
                <input value={siteName} onChange={e => setSiteName(e.target.value)} style={{ ...inputStyle, maxWidth: '280px' }} />
              </div>
              <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
                <button onClick={saveTheme} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer' }}>Apply Theme</button>
                <button onClick={resetTheme} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', background: 'transparent', border: '1px solid #c0392b', color: '#c0392b', fontSize: '.9rem', cursor: 'pointer' }}>Reset to Default</button>
              </div>
            </div>
          )}

          {/* ── SECURITY ── */}
          {tab === 'security' && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '.5rem' }}>Change Password</h2>
              <p style={{ color: 'var(--muted)', fontSize: '.9rem', marginBottom: '1.5rem' }}>Default password is <code style={{ background: 'var(--surface)', padding: '.15rem .4rem', borderRadius: '4px' }}>musky2025</code>. Change it here.</p>
              <div style={{ maxWidth: '360px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div><label style={labelStyle}>Current Password</label><input type="password" value={currentPw} onChange={e => setCurrentPw(e.target.value)} placeholder="Current password" style={inputStyle} /></div>
                <div><label style={labelStyle}>New Password</label><input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="Min. 6 characters" style={inputStyle} /></div>
                <div><label style={labelStyle}>Confirm New Password</label><input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="Repeat new password" style={inputStyle} /></div>
                <button onClick={changePassword} style={{ padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontSize: '.9rem', cursor: 'pointer', width: 'fit-content' }}>Update Password</button>
              </div>
            </div>
          )}

        </div>
      </div>

      <Toast message={toastMsg} onDone={() => setToastMsg('')} />

      <style>{`@media (max-width: 600px) { .admin-two-col { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
