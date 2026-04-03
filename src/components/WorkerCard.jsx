export default function WorkerCard({ worker, delay = 0 }) {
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
        fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16,
        color: 'var(--mint)',
        flexShrink: 0,
        border: '1px solid var(--border)',
      }}>
        {worker.name?.[0]?.toUpperCase() ?? 'W'}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{worker.name}</div>
        <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 3 }}>
          {worker.profession} · {worker.experience} yrs exp
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>📍 {worker.location}</div>
      </div>
      <div style={{ textAlign: 'right' }}>
        {worker.rating && (
          <div style={{ fontSize: 13, color: '#d97706', fontWeight: 600, marginBottom: 6 }}>★ {worker.rating}</div>
        )}
        <button className="btn-primary" style={{ fontSize: 12, padding: '6px 14px' }}>Hire</button>
      </div>
    </div>
  )
}