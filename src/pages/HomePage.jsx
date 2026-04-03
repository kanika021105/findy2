import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/authcontext'
import { listingsAPI, vendorsAPI } from '../services/api'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ListingCard from '../components/ListingCard'
import VendorCard from '../components/VendorCard'

const NAV_CARDS = [
  { to: '/listings',  title: 'Listings',  desc: 'Browse local services & shops'  },
  { to: '/vendors',   title: 'Vendors',   desc: 'Find live vendors near you'      },
  { to: '/workers',   title: 'Workers',   desc: 'Hire skilled professionals'       },
  { to: '/around',    title: 'Around',    desc: 'Explore places near you'         },
]

export default function HomePage() {
  const { user } = useAuth()
  const ref = useScrollReveal()
  const [listings, setListings] = useState([])
  const [vendors,  setVendors]  = useState([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    Promise.all([listingsAPI.getAll(), vendorsAPI.getLive()])
      .then(([l, v]) => {
        setListings(l.data?.listings ?? l.data ?? [])
        setVendors(v.data?.vendors  ?? v.data ?? [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div ref={ref} className="page-container" style={{ background: 'var(--bg)' }}>
      {/* Hero greeting */}
      <div style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '40px 40px 32px' }}>
        <div className="sr">
          <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>
            Good day, <span style={{ color: 'var(--mint)' }}>{user?.name ?? 'Explorer'}</span> 
          </p>
          <p style={{ fontSize: 14, color: 'var(--muted)' }}>What are you looking for today?</p>
        </div>

        {/* search bar (cosmetic) */}
        <div className="sr d1" style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'var(--bg)', border: '1px solid var(--border)',
          borderRadius: 100, padding: '12px 20px', marginTop: 20,
          maxWidth: 500, cursor: 'text',
        }}>
          <span style={{ fontSize: 16 }}>🔍</span>
          <span style={{ fontSize: 14, color: 'var(--muted)' }}>Search vendors, workers, places…</span>
        </div>
      </div>

      {/* nav cards */}
      <div style={{ padding: '28px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14, maxWidth: 700 }}>
          {NAV_CARDS.map(({ to, icon, title, desc }, i) => (
            <Link key={to} to={to} className="card sr" style={{
              padding: '20px 18px', textDecoration: 'none', color: 'inherit',
              transitionDelay: `${i * 0.08}s`,
            }}>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>{desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* trending listings */}
      <div style={{ padding: '0 40px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20 }}>Trending Listings</h2>
        <Link to="/listings" style={{ fontSize: 13, color: 'var(--mint)', textDecoration: 'none' }}>See all →</Link>
      </div>
      {loading ? (
        <p style={{ padding: '0 40px', fontSize: 14, color: 'var(--muted)' }}>Loading…</p>
      ) : (
        <div style={{ display: 'flex', gap: 16, padding: '0 40px 32px', overflowX: 'auto', scrollbarWidth: 'none' }}>
          {listings.slice(0, 5).map((l, i) => (
            <div key={l._id ?? i} style={{ flex: '0 0 220px' }}>
              <ListingCard listing={l} delay={i * 0.07} />
            </div>
          ))}
        </div>
      )}

      {/* live vendors */}
      <div style={{ padding: '0 40px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20 }}>Live Vendors</h2>
        <Link to="/vendors" style={{ fontSize: 13, color: 'var(--mint)', textDecoration: 'none' }}>See all →</Link>
      </div>
      <div style={{ display: 'flex', gap: 16, padding: '0 40px 40px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {vendors.slice(0, 5).map((v, i) => (
          <div key={v._id ?? i} style={{ flex: '0 0 280px' }}>
            <VendorCard vendor={v} delay={i * 0.07} />
          </div>
        ))}
      </div>

      {/* role-specific CTA */}
      {user?.role === 'vendor' && (
        <div style={{ margin: '0 40px 40px', padding: 24, background: 'var(--mint-soft)', borderRadius: 20, border: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: 6 }}>You're a vendor 🏪</p>
          <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 14 }}>Go live to broadcast your shop to nearby explorers.</p>
          <Link to="/vendor-dashboard" className="btn-primary" style={{ fontSize: 13, padding: '10px 20px' }}>Open Dashboard</Link>
        </div>
      )}
    </div>
  )
}