import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authcontext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { to: '/listings', label: 'Listings' },
    { to: '/vendors',  label: 'Vendors'  },
    { to: '/workers',  label: 'Workers'  },
    { to: '/around',   label: 'Around'   },
  ]

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 40px', height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'background 0.4s, backdrop-filter 0.4s, border-color 0.4s',
        background: scrolled ? 'rgba(244,250,247,0.88)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--mint)', textDecoration: 'none', letterSpacing: '-0.02em' }}>
        Findy
      </Link>

      {/* Desktop Links */}
      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hidden-mobile">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            style={({ isActive }) => ({
              padding: '7px 14px',
              borderRadius: '100px',
              fontSize: 13,
              fontFamily: 'DM Sans, sans-serif',
              textDecoration: 'none',
              color: isActive ? 'var(--mint)' : 'var(--muted)',
              background: isActive ? 'var(--mint-soft)' : 'transparent',
              transition: 'all 0.15s',
            })}
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Right actions */}
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {user ? (
          <>
            <Link
              to="/profile"
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'var(--mint)',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14,
                textDecoration: 'none',
              }}
            >
              {user.name?.[0]?.toUpperCase() ?? 'U'}
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-outline" style={{ padding: '8px 18px', fontSize: 13 }}>Login</Link>
            <Link to="/signup" className="btn-primary" style={{ padding: '8px 18px', fontSize: 13 }}>Sign up</Link>
          </>
        )}
      </div>
    </nav>
  )
}