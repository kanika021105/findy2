import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/authcontext'
import { vendorsAPI } from '../services/api'

export default function VendorDashboardPage() {
  const { user }  = useAuth()
  const [isLive, setIsLive]   = useState(false)
  const [liveMin, setLiveMin] = useState(0)
  const [msg, setMsg]         = useState({ type: '', text: '' })
  const [loading, setLoading] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearInterval(timerRef.current), [])

  const goLive = () => {
    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          await vendorsAPI.goLive({ vendorId: user?._id, lat: coords.latitude, lng: coords.longitude })
          setIsLive(true)
          setLiveMin(0)
          timerRef.current = setInterval(() => setLiveMin(m => m + 1), 60000)
          setMsg({ type: 'success', text: 'You are now live! Nearby explorers can see you.' })
        } catch (err) {
          setMsg({ type: 'error', text: err.response?.data?.message ?? 'Failed to go live.' })
        } finally { setLoading(false) }
      },
      (err) => { setMsg({ type: 'error', text: 'Location access denied: ' + err.message }); setLoading(false) },
      { timeout: 10000 }
    )
  }

  const stopLive = () => {
    clearInterval(timerRef.current)
    setIsLive(false)
    setMsg({ type: '', text: '' })
  }

  const stats = [
    { val: 142,    label: 'Profile views' },
    { val: 38,     label: 'Enquiries'     },
    { val: liveMin, label: 'Live minutes'  },
  ]

  return (
    <div className="page-container" style={{ background: 'var(--bg)', maxWidth: 700, margin: '0 auto', padding: '32px 40px 60px' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>Vendor Dashboard</h1>
      <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 32 }}>Manage your shop presence on Findy</p>

      {/* stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 32 }}>
        {stats.map(({ val, label }) => (
          <div key={label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '18px 14px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 30, color: 'var(--mint)' }}>{val}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* go live card */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 28, textAlign: 'center' }}>
        {isLive && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--mint-soft)', color: 'var(--mint-dark)', padding: '8px 20px', borderRadius: 100, fontSize: 13, fontWeight: 500, marginBottom: 16 }}>
            <span className="live-dot" />
            Broadcasting your location
          </div>
        )}

        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 22, marginBottom: 8 }}>
          {isLive ? 'You are Live!' : 'Go Live'}
        </h2>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 20 }}>
          {isLive
            ? 'Explorers nearby can see your shop right now.'
            : 'Start broadcasting your location to nearby explorers instantly.'}
        </p>

        {msg.text && (
          <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'} style={{ textAlign: 'left' }}>{msg.text}</div>
        )}

        {isLive ? (
          <button onClick={stopLive} style={{ background: '#fef2f2', color: '#991b1b', border: '1px solid #fecaca', padding: '13px 28px', borderRadius: 100, fontFamily: 'DM Sans, sans-serif', fontSize: 14, cursor: 'pointer' }}>
            ⏹ Stop Live
          </button>
        ) : (
          <button className="btn-primary" onClick={goLive} disabled={loading} style={{ fontSize: 15, padding: '13px 32px' }}>
            {loading ? 'Getting location…' : '📍 Go Live Now'}
          </button>
        )}
      </div>
    </div>
  )
}