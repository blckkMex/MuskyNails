const items = ['✦ Gel Polish', '✦ Hand Spa', '✦ Dry Manicure', '✦ Acrylic Extension', '✦ Polygel Extension', '✦ Dry Pedicure', '✦ Permanent Extension', '✦ 20% Off New Clients'];

export default function Marquee() {
  return (
    <div style={{ overflow: 'hidden', padding: '.8rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
      <div style={{ display: 'flex', gap: 0, whiteSpace: 'nowrap', animation: 'marquee 25s linear infinite' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} style={{ color: 'var(--rose)', fontSize: '.85rem', letterSpacing: '.12em', padding: '0 2rem' }}>{item}</span>
        ))}
      </div>
    </div>
  );
}
