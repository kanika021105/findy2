import { useEffect, useState } from 'react'
import { listingsAPI } from '../services/api'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ListingCard from '../components/ListingCard'

const FILTERS = ['All', 'Food', 'Services', 'Shops', 'Tourism', 'Health']

export default function ListingsPage() {
  const ref = useScrollReveal()
  const [listings, setListings] = useState([])
  const [filtered, setFiltered] = useState([])
  const [active, setActive]     = useState('All')
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')

  useEffect(() => {
    listingsAPI.getAll()
      .then(({ data }) => {
        const items = data?.listings ?? data ?? []
        setListings(items)
        setFiltered(items)
      })
      .catch(() => setError('Could not load listings.'))
      .finally(() => setLoading(false))
  }, [])

  const applyFilter = (f) => {
    setActive(f)
    setFiltered(f === 'All' ? listings : listings.filter(l => l.category?.toLowerCase() === f.toLowerCase()))
  }

  return (
    <div ref={ref} className="page-container" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: '32px 40px 8px' }}>
        <h1 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>Listings</h1>
        <p className="sr d1" style={{ fontSize: 14, color: 'var(--muted)' }}>Explore local services &amp; shops near you</p>
      </div>

      {/* filters */}
      <div style={{ display: 'flex', gap: 8, padding: '16px 40px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => applyFilter(f)}
            style={{
              background: active === f ? 'var(--mint)' : 'var(--surface)',
              color: active === f ? '#fff' : 'var(--ink)',
              border: `1px solid ${active === f ? 'var(--mint)' : 'var(--border)'}`,
              borderRadius: 100, padding: '7px 16px', fontSize: 13,
              fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
              whiteSpace: 'nowrap', transition: 'all 0.15s',
            }}
          >{f}</button>
        ))}
      </div>

      {loading && <p style={{ padding: '20px 40px', fontSize: 14, color: 'var(--muted)' }}>Loading listings…</p>}
      {error   && <p style={{ padding: '20px 40px', fontSize: 14, color: '#991b1b' }}>{error}</p>}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 16, padding: '8px 40px 40px',
      }}>
        {filtered.map((l, i) => <ListingCard key={l._id ?? i} listing={l} delay={i * 0.05} />)}
      </div>

      {!loading && filtered.length === 0 && (
        <p style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)' }}>No listings found.</p>
      )}
    </div>
  )
}