import { Link } from 'react-router-dom'

const EMOJI_MAP = {
  food: '🍜', services: '⚡', shop: '🛍️', tourism: '🌳', health: '🏥', default: '📌',
}

export default function ListingCard({ listing, delay = 0 }) {
  const emoji = EMOJI_MAP[listing.category] ?? EMOJI_MAP.default

  return (
    <Link
      to={`/listings/${listing._id}`}
      className="card sr"
      style={{
        display: 'block', textDecoration: 'none', color: 'inherit',
        transitionDelay: `${delay}s`,
        overflow: 'hidden',
      }}
    >
      <div style={{ height: 110, background: 'var(--mint-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42 }}>
        {emoji}
      </div>
      <div style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14 }}>{listing.title}</span>
          <span className="badge-mint">{listing.category ?? 'local'}</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>📍 {listing.location}</div>
        <div style={{ fontSize: 14, color: 'var(--mint)', fontWeight: 600 }}>{listing.price}</div>
      </div>
    </Link>
  )
}