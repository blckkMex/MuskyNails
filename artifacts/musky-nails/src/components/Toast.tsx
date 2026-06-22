import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  onDone: () => void;
}

export default function Toast({ message, onDone }: ToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!message) return;
    setVisible(true);
    const t = setTimeout(() => { setVisible(false); setTimeout(onDone, 400); }, 3000);
    return () => clearTimeout(t);
  }, [message]);

  if (!message) return null;

  return (
    <div style={{
      position: 'fixed', bottom: '6rem', right: '2rem',
      background: 'var(--rose)', color: 'var(--bg)',
      padding: '.8rem 1.5rem', borderRadius: '50px', fontSize: '.9rem',
      zIndex: 2000, pointerEvents: 'none',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(10px)',
      transition: 'all .4s',
    }}>
      {message}
    </div>
  );
}
