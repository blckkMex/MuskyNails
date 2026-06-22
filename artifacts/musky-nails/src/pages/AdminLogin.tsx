import { useState } from 'react';
import { useLocation } from 'wouter';
import { login } from '../auth';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [, navigate] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      navigate('/admin/panel');
    } else {
      setError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '2rem',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: 'var(--rose)', marginBottom: '.4rem' }}>
            Musky <span style={{ color: 'var(--cream)' }}>Nails</span>
          </div>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', color: 'var(--muted)', fontSize: '1rem', letterSpacing: '.12em' }}>
            Admin Access
          </p>
        </div>

        <form onSubmit={handleSubmit}
          style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '2.5rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '.8rem', color: 'var(--muted)', letterSpacing: '.1em', display: 'block', marginBottom: '.5rem' }}>
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="Enter admin password"
              autoFocus
              style={{
                width: '100%', background: 'var(--surface)', border: '1px solid var(--border)',
                color: 'var(--cream)', padding: '.85rem 1rem', borderRadius: '10px',
                fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', outline: 'none',
                transition: 'border .3s',
                borderColor: error ? '#c0392b' : 'var(--border)',
              }}
              onFocus={e => { if (!error) e.currentTarget.style.borderColor = 'var(--rose)'; }}
              onBlur={e => { if (!error) e.currentTarget.style.borderColor = 'var(--border)'; }}
            />
            {error && (
              <p style={{ color: '#c0392b', fontSize: '.82rem', marginTop: '.5rem' }}>{error}</p>
            )}
          </div>

          <button type="submit"
            style={{
              width: '100%', padding: '.9rem', background: 'var(--rose)', border: 'none',
              color: 'var(--bg)', fontFamily: "'Playfair Display', serif", fontSize: '1.05rem',
              borderRadius: '50px', cursor: 'pointer', transition: 'background .3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--mauve)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'var(--rose)')}>
            Sign In
          </button>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <a href="/" style={{ color: 'var(--muted)', fontSize: '.85rem', textDecoration: 'none', transition: 'color .3s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--rose)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}>
              ← Back to site
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
