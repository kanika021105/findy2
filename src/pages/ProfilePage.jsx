import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authcontext'

const ROLE_BADGE = {
  explorer: { bg: '#e0f2fe', color: '#0369a1', label: 'Explorer' },
  vendor:   { bg: '#fef3c7', color: '#92400e', label: 'Vendor'   },
  worker:   { bg: '#ccfbec', color: '#065f46', label: 'Worker'   },
}

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 16, marginBottom: 16, color: 'var(--muted)' }}>You're not logged in.</p>
          <Link to="/login" className="btn-primary">Sign in</Link>
        </div>
      </div>
    )
  }

  const badge = ROLE_BADGE[user.role] ?? ROLE_BADGE.explorer
  const handleLogout = () => { logout(); navigate('/') }

  const menuItems = [
    { label: 'My Listings',       value: '3 listings',   to: '/listings'          },
    { icon: '❤️', label: 'Saved Places',      value: '7 saved',      to: '/around'            },
    {  label: 'Vendor Dashboard',  value: 'Manage shop',  to: '/vendor-dashboard'  },
    { icon: '⚙️', label: 'Settings',          value: '',             to: '#'                  },
  ]

  return (
    <div className="page-container" style={{ background: 'var(--bg)', maxWidth: 600, margin: '0 auto' }}>
      {/* hero */}
      <div style={{
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        padding: '40px 40px 32px', textAlign: 'center',
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: 'var(--mint)', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 30,
          margin: '0 auto 16px',
        }}>
          {user.name?.[0]?.toUpperCase() ?? 'U'}
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 24, marginBottom: 4 }}>{user.name}</h1>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 12 }}>{user.email}</p>
        <span style={{ display: 'inline-block', background: badge.bg, color: badge.color, padding: '4px 14px', borderRadius: 100, fontSize: 12, fontWeight: 500 }}>
          {badge.label}
        </span>
      </div>

      {/* menu */}
      <div style={{ padding: '20px 32px 16px' }}>
        {menuItems.map(({ icon, label, value, to }) => (
          <Link key={label} to={to} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{
              padding: '14px 18px', marginBottom: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderRadius: 14,
            }}>
              <span style={{ fontSize: 14 }}>{icon} {label}</span>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>{value || '→'}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* logout */}
      <div style={{ padding: '8px 32px 48px' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%', background: '#fef2f2', color: '#991b1b',
            border: '1px solid #fecaca', padding: '13px', borderRadius: 100,
            fontFamily: 'DM Sans, sans-serif', fontSize: 15, cursor: 'pointer',
            transition: 'background 0.15s',
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  )
}