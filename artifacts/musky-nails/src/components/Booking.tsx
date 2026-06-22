import { useState, useRef, useEffect } from 'react';
import type { Service } from '../store';

interface BookingProps {
  services: Service[];
  onToast: (msg: string) => void;
}

export default function Booking({ services, onToast }: BookingProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [msg, setMsg] = useState('');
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

  const submit = () => {
    if (!name.trim() || !phone.trim() || !service) { onToast('Please fill name, phone and service'); return; }
    onToast("✨ Appointment requested! We'll confirm shortly.");
    setName(''); setPhone(''); setService(''); setDate(''); setMsg('');
  };

  const inputStyle: React.CSSProperties = { background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.75rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', transition: 'border .3s', width: '100%' };
  const labelStyle: React.CSSProperties = { fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.08em', display: 'block', marginBottom: '.4rem' };

  return (
    <section id="booking" style={{ padding: '5rem 2rem', background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }} ref={sectionRef}>
      <div className="reveal" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '.95rem', letterSpacing: '.18em', display: 'block', marginBottom: '.8rem' }}>Reserve Your Spot</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>Book an Appointment</h2>
        <p style={{ color: 'var(--muted)' }}>Ready for your next look? Fill in below and we'll confirm shortly.</p>
        <span style={{ display: 'inline-block', marginTop: '1rem', background: 'var(--rose)', color: '#fff', padding: '.4rem 1.2rem', borderRadius: '50px', fontSize: '.8rem', letterSpacing: '.05em' }}>
          🎉 20% OFF for New Clients
        </span>

        <div className="booking-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem', textAlign: 'left' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={labelStyle}>FULL NAME</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={labelStyle}>PHONE</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" type="tel" style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={labelStyle}>SERVICE</label>
            <select value={service} onChange={e => setService(e.target.value)} style={inputStyle}>
              <option value="">Select a service...</option>
              {services.map(s => (
                <option key={s.id} value={s.name}>{s.name} — {s.price}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={labelStyle}>PREFERRED DATE</label>
            <input value={date} onChange={e => setDate(e.target.value)} type="date" style={inputStyle} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gridColumn: '1 / -1' }}>
            <label style={labelStyle}>MESSAGE</label>
            <textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="Any special requests or nail art ideas?"
              style={{ ...inputStyle, resize: 'vertical', minHeight: '90px' }} />
          </div>
        </div>

        <button onClick={submit}
          style={{ width: '100%', marginTop: '1.2rem', padding: '1rem', background: 'var(--rose)', border: 'none', color: 'var(--bg)', fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', borderRadius: '50px', cursor: 'pointer', transition: 'all .3s' }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--mauve)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--rose)'}>
          Confirm Appointment ✨
        </button>
      </div>
      <style>{`
        @media (max-width: 768px) { .booking-form-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
