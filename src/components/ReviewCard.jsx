export default function ReviewCard({ review }) {
  const stars = Math.min(5, Math.max(1, Math.round(review.rating ?? 5)))
  return (
    <div className="card" style={{ padding: '14px 16px', marginBottom: 10 }}>
      <div style={{ color: '#d97706', fontSize: 13, marginBottom: 6 }}>
        {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
      </div>
      <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.55, marginBottom: 8 }}>{review.comment}</p>
      <div style={{ fontSize: 12, fontWeight: 600 }}>{review.name ?? 'Anonymous'}</div>
    </div>
  )
}