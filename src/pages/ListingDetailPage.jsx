import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { listingsAPI, reviewsAPI, enquiryAPI } from '../services/api'
import { useAuth } from '../context/authcontext'
import ReviewCard from '../components/ReviewCard'

export default function ListingDetailPage() {
  const { id }   = useParams()
  const { user } = useAuth()
  const [listing,  setListing]  = useState(null)
  const [reviews,  setReviews]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [starRating, setStar]   = useState(0)
  const [comment,    setComment]= useState('')
  const [enq, setEnq]           = useState({ name: '', phone: '', message: '' })
  const [msg, setMsg]           = useState({ review: '', enquiry: '' })

  useEffect(() => {
    Promise.all([listingsAPI.getById(id), reviewsAPI.getForListing(id)])
      .then(([l, r]) => {
        setListing(l.data?.listing ?? l.data)
        setReviews(r.data?.reviews ?? r.data ?? [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  const submitReview = async () => {
    if (!starRating || !comment) return
    try {
      await reviewsAPI.add({ listingId: id, rating: starRating, comment, name: user?.name })
      setReviews(prev => [{ rating: starRating, comment, name: user?.name ?? 'You' }, ...prev])
      setStar(0); setComment('')
      setMsg(m => ({ ...m, review: 'Review submitted! Thank you.' }))
    } catch { setMsg(m => ({ ...m, review: 'Could not submit review.' })) }
  }

  const submitEnquiry = async () => {
    try {
      await enquiryAPI.send({ ...enq, listingId: id })
      setEnq({ name: '', phone: '', message: '' })
      setMsg(m => ({ ...m, enquiry: 'Enquiry sent successfully!' }))
    } catch { setMsg(m => ({ ...m, enquiry: 'Could not send enquiry.' })) }
  }

  if (loading) return <p style={{ padding: 40, color: 'var(--muted)' }}>Loading…</p>
  if (!listing) return <p style={{ padding: 40 }}>Listing not found.</p>

  const EMOJI_MAP = { food: '🍜', services: '⚡', shop: '🛍️', tourism: '🌳', health: '🏥', default: '📌' }
  const emoji = EMOJI_MAP[listing.category] ?? EMOJI_MAP.default

  return (
    <div className="page-container" style={{ background: 'var(--bg)', maxWidth: 720, margin: '0 auto' }}>
      <div style={{ height: 200, background: 'var(--mint-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72 }}>{emoji}</div>

      <div style={{ padding: '24px 32px' }}>
        <Link to="/listings" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>← Back to listings</Link>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginTop: 16, marginBottom: 10 }}>{listing.title}</h1>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
          <span style={{ fontSize: 14, color: 'var(--muted)' }}>📍 {listing.location}</span>
          <span style={{ fontSize: 14, color: 'var(--muted)' }}>⭐ {listing.rating ?? '4.5'}</span>
        </div>
        <div style={{ fontSize: 22, color: 'var(--mint)', fontWeight: 700, marginBottom: 16 }}>{listing.price}</div>
        <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>{listing.description}</p>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '0 32px' }} />

      {/* reviews */}
      <div style={{ padding: '24px 32px' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Reviews</h2>
        {reviews.length === 0 && <p style={{ fontSize: 14, color: 'var(--muted)' }}>No reviews yet. Be the first!</p>}
        {reviews.map((r, i) => <ReviewCard key={i} review={r} />)}

        <div style={{ marginTop: 24 }}>
          <p style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>Add a review</p>
          {msg.review && <div className={msg.review.includes('Thank') ? 'alert-success' : 'alert-error'}>{msg.review}</div>}
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {[1,2,3,4,5].map(n => (
              <button key={n} onClick={() => setStar(n)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24, color: n <= starRating ? '#d97706' : 'var(--border)', transition: 'color 0.15s' }}>★</button>
            ))}
          </div>
          <textarea className="input" rows={3} placeholder="Write your review…" value={comment} onChange={e => setComment(e.target.value)} style={{ resize: 'none', marginBottom: 10 }} />
          <button className="btn-primary" onClick={submitReview}>Submit Review</button>
        </div>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--line)', margin: '0 32px' }} />

      {/* enquiry */}
      <div style={{ padding: '24px 32px 40px' }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, marginBottom: 16 }}>Send Enquiry</h2>
        {msg.enquiry && <div className={msg.enquiry.includes('success') ? 'alert-success' : 'alert-error'}>{msg.enquiry}</div>}
        {[
          { key: 'name',    placeholder: 'Your name',    type: 'text' },
          { key: 'phone',   placeholder: 'Phone',        type: 'tel'  },
        ].map(({ key, placeholder, type }) => (
          <input key={key} className="input" type={type} placeholder={placeholder} value={enq[key]} onChange={e => setEnq({ ...enq, [key]: e.target.value })} style={{ marginBottom: 10 }} />
        ))}
        <textarea className="input" rows={3} placeholder="Your message…" value={enq.message} onChange={e => setEnq({ ...enq, message: e.target.value })} style={{ resize: 'none', marginBottom: 12 }} />
        <button className="btn-outline" onClick={submitEnquiry}>Send Enquiry</button>
      </div>
    </div>
  )
}