export default function VendorCard({ vendor, delay = 0 }) {
  return (
    <div
      className="card sr"
      style={{
        padding: '18px 20px',
        display: 'flex', alignItems: 'center', gap: 16,
        transitionDelay: `${delay}s`,
        cursor: 'pointer',
      }}
    >
      <div style={{
        width: 52, height: 52, borderRadius: '50%',
        background: 'var(--mint-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22, flexShrink: 0,
        border: '1px solid var(--border)',
      }}>
        🏪
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{vendor.name}</div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 3 }}>{vendor.shopType}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>📍 {vendor.location}</div>
      </div>
      {vendor.isLive
        ? <span className="badge-live"><span className="live-dot" />Live</span>
        : <span style={{ fontSize: 11, color: 'var(--muted)' }}>Offline</span>
      }
    </div>
  )
}