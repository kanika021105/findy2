import { useEffect, useState } from 'react'
import { aroundAPI } from '../services/api'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useGeolocation } from '../hooks/useGeolocation'

const CATEGORIES = ['All', 'Park', 'Cafe', 'Restaurant', 'Hospital', 'Shop', 'Game Zone']


export default function AroundPage() {
  const ref = useScrollReveal()
  const { coords, loading: geoLoading, error: geoError, getLocation } = useGeolocation()
  const [places,   setPlaces]   = useState([])
  const [filtered, setFiltered] = useState([])
  const [active,   setActive]   = useState('All')
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  useEffect(() => { getLocation() }, [])

  useEffect(() => {
    if (!coords) return
    setLoading(true)
    aroundAPI.getNearby(coords.lat, coords.lng)
      .then(({ data }) => {
        const items = data?.places ?? data ?? []
        setPlaces(items)
        setFiltered(items)
      })
      .catch(() => setError('Could not load nearby places.'))
      .finally(() => setLoading(false))
  }, [coords])

  const applyFilter = (f) => {
    setActive(f)
    setFiltered(f === 'All' ? places : places.filter(p => p.type?.toLowerCase() === f.toLowerCase()))
  }

  return (
    <div ref={ref} className="page-container" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: '32px 40px 16px' }}>
        <h1 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>Around You</h1>
        <p className="sr d1" style={{ fontSize: 14, color: 'var(--muted)' }}>Discover places within 2km of your location</p>
      </div>

      {/* mini map mockup */}
      <div style={{
        margin: '0 40px 20px',
        height: 180, borderRadius: 20,
        background: 'var(--mint-soft)',
        border: '1px solid var(--border)',
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* grid lines */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} />
        {/* you dot */}
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(15,184,146,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--mint)', border: '2px solid white' }} />
          </div>
          <span style={{ fontSize: 11, background: 'var(--surface)', padding: '2px 8px', borderRadius: 100, border: '1px solid var(--border)', fontWeight: 500 }}>You</span>
        </div>
        {/* scattered place pins */}
        {[{left:'20%',top:'30%',e:'🌳'},{left:'72%',top:'25%',e:'☕'},{left:'76%',top:'65%',e:'🍽️'},{left:'14%',top:'68%',e:'🏥'},{left:'55%',top:'78%',e:'🛍️'}].map((p,i)=>(
          <div key={i} style={{ position: 'absolute', left: p.left, top: p.top, zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--surface)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{p.e}</div>
          </div>
        ))}
        {coords && (
          <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 10, color: 'var(--mint)', fontWeight: 500 }}>
            📡 {coords.lat.toFixed(3)}, {coords.lng.toFixed(3)}
          </div>
        )}
      </div>

      {geoLoading && <p style={{ padding: '0 40px', fontSize: 14, color: 'var(--muted)' }}>Detecting your location…</p>}
      {geoError   && <p style={{ padding: '0 40px', fontSize: 14, color: '#991b1b' }}>Location error: {geoError}</p>}

      <div style={{ display: 'flex', gap: 8, padding: '0 40px 16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => applyFilter(c)} style={{
            background: active === c ? 'var(--mint)' : 'var(--surface)',
            color: active === c ? '#fff' : 'var(--ink)',
            border: `1px solid ${active === c ? 'var(--mint)' : 'var(--border)'}`,
            borderRadius: 100, padding: '7px 16px', fontSize: 13,
            fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
            whiteSpace: 'nowrap', transition: 'all 0.15s',
          }}>{c}</button>
        ))}
      </div>

      {loading && <p style={{ padding: '0 40px', fontSize: 14, color: 'var(--muted)' }}>Loading nearby places…</p>}
      {error   && <p style={{ padding: '0 40px', fontSize: 14, color: '#991b1b' }}>{error}</p>}

      <div style={{ padding: '0 40px 40px' }}>
        {filtered.map((p, i) => (
          <div key={p._id ?? i} className="card sr" style={{
            padding: '14px 18px', marginBottom: 12,
            display: 'flex', alignItems: 'center', gap: 14,
            transitionDelay: `${i * 0.05}s`,
          }}>
            <div style={{ fontSize: 26, flexShrink: 0 }}>{CAT_ICON[p.type?.toLowerCase()] ?? CAT_ICON.default}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{p.name}</div>
              <div style={{ fontSize: 12, color: 'var(--mint)', fontWeight: 500, marginBottom: 2 }}>{p.type}</div>
              {p.address && <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.address}</div>}
            </div>
            {p.distance && (
              <div style={{ background: 'var(--mint-soft)', color: 'var(--mint-dark)', padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
                {p.distance}
              </div>
            )}
          </div>
        ))}

        {!loading && !geoLoading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🗺️</div>
            <p style={{ fontSize: 15 }}>
              {coords ? 'No places found nearby.' : 'Allow location access to discover places around you.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}