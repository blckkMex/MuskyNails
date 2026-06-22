import { useState, useRef, useEffect } from 'react';
import type { Review } from '../store';

interface ReviewsProps {
  reviews: Review[];
  onAddReview: (name: string, rating: number, text: string) => void;
}

export default function Reviews({ reviews, onAddReview }: ReviewsProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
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
    if (!name.trim() || !text.trim()) return;
    onAddReview(name.trim(), rating, text.trim());
    setName(''); setText('');
  };

  return (
    <section id="reviews" style={{ padding: '5rem 2rem' }} ref={sectionRef}>
      <div className="reveal" style={{ textAlign: 'center' }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--rose)', fontSize: '.95rem', letterSpacing: '.18em', display: 'block', marginBottom: '.8rem' }}>Client Love</span>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem,4vw,3rem)', marginBottom: '1rem' }}>What They're Saying</h2>
        <p style={{ color: 'var(--muted)', maxWidth: '500px', lineHeight: 1.7, marginBottom: '3rem', marginInline: 'auto' }}>Real words from real clients who left glowing — literally.</p>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', paddingBottom: '1rem', scrollSnapType: 'x mandatory', maxWidth: '1100px', margin: '0 auto' }}>
        {reviews.map(r => (
          <div key={r.id} style={{ minWidth: '320px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.8rem', scrollSnapAlign: 'start', flexShrink: 0 }}>
            <div style={{ color: 'var(--rose)', fontSize: '1.1rem', marginBottom: '.8rem', letterSpacing: '.1em' }}>{'⭐'.repeat(r.rating)}</div>
            <div style={{ color: 'var(--muted)', fontSize: '.95rem', lineHeight: 1.7, marginBottom: '1rem', fontStyle: 'italic' }}>"{r.text}"</div>
            <div style={{ fontWeight: 500, fontSize: '.9rem' }}>— {r.name}</div>
          </div>
        ))}
      </div>

      <div className="reveal" style={{ maxWidth: '500px', margin: '3rem auto 0', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '16px', padding: '2rem' }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem', fontSize: '1.3rem' }}>Leave a Review ✨</h3>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.08em', display: 'block', marginBottom: '.4rem' }}>YOUR NAME</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Priya S."
            style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.7rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', width: '100%' }} />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.08em', display: 'block', marginBottom: '.4rem' }}>RATING</label>
          <select value={rating} onChange={e => setRating(Number(e.target.value))}
            style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.7rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', width: '100%' }}>
            <option value={5}>⭐⭐⭐⭐⭐ — Absolutely loved it!</option>
            <option value={4}>⭐⭐⭐⭐ — Really great</option>
            <option value={3}>⭐⭐⭐ — Pretty good</option>
          </select>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.08em', display: 'block', marginBottom: '.4rem' }}>YOUR REVIEW</label>
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Share your experience..."
            style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--cream)', padding: '.7rem 1rem', borderRadius: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', outline: 'none', width: '100%', resize: 'vertical', minHeight: '80px' }} />
        </div>
        <button onClick={submit}
          style={{ width: '100%', padding: '.65rem 1.5rem', borderRadius: '50px', border: 'none', background: 'var(--rose)', color: 'var(--bg)', fontFamily: "'DM Sans', sans-serif", fontSize: '.9rem', cursor: 'pointer', transition: 'all .3s' }}
          onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--mauve)'}
          onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--rose)'}>
          Submit Review
        </button>
      </div>
    </section>
  );
}
