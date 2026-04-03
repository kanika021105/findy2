import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      padding: '48px 40px',
      borderTop: '1px solid var(--line)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16,
      marginTop: 'auto',
    }}>
      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: 'var(--mint)' }}>
        Findy
      </div>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {[
          { to: '/listings', label: 'Listings'  },
          { to: '/vendors',  label: 'Vendors'   },
          { to: '/workers',  label: 'Workers'   },
          { to: '/around',   label: 'Around'    },
        ].map(({ to, label }) => (
          <Link key={to} to={to} style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>
            {label}
          </Link>
        ))}
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted)' }}>
        © 2026 Findy · Discover what's around you
      </div>
    </footer>
  )
}