import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { vendorsAPI } from '../services/api'
import { useScrollReveal } from '../hooks/useScrollReveal'
import VendorCard from '../components/VendorCard'

export default function VendorsPage() {
  const ref = useScrollReveal()
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    vendorsAPI.getLive()
      .then(({ data }) => setVendors(data?.vendors ?? data ?? []))
      .catch(() => setError('Could not load vendors.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div ref={ref} className="page-container" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: '32px 40px 16px' }}>
        <h1 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>Live Vendors</h1>
        <p className="sr d1" style={{ fontSize: 14, color: 'var(--muted)' }}>Vendors broadcasting their location right now</p>
      </div>

      {loading && <p style={{ padding: '0 40px', fontSize: 14, color: 'var(--muted)' }}>Loading vendors…</p>}
      {error   && <p style={{ padding: '0 40px', fontSize: 14, color: '#991b1b' }}>{error}</p>}

      <div style={{ padding: '0 40px 24px' }}>
        {vendors.map((v, i) => <VendorCard key={v._id ?? i} vendor={v} delay={i * 0.06} />)}
        {!loading && vendors.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🏪</div>
            <p style={{ fontSize: 15 }}>No vendors are live right now. Check back soon!</p>
          </div>
        )}
      </div>

      <div style={{ padding: '0 40px 40px' }}>
        <Link to="/vendor-register" className="btn-outline" style={{ display: 'block', textAlign: 'center' }}>
          Register as a Vendor
        </Link>
      </div>
    </div>
  )
}