import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { workersAPI } from '../services/api'
import { useScrollReveal } from '../hooks/useScrollReveal'
import WorkerCard from '../components/WorkerCard'

const PROFESSIONS = ['All', 'Electrician', 'Plumber', 'Carpenter', 'Painter', 'Mechanic', 'Cleaner']

export default function WorkersPage() {
  const ref = useScrollReveal()
  const [workers,  setWorkers]  = useState([])
  const [filtered, setFiltered] = useState([])
  const [active,   setActive]   = useState('All')
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState('')

  useEffect(() => {
    workersAPI.getAll()
      .then(({ data }) => {
        const items = data?.workers ?? data ?? []
        setWorkers(items)
        setFiltered(items)
      })
      .catch(() => setError('Could not load workers.'))
      .finally(() => setLoading(false))
  }, [])

  const applyFilter = (f) => {
    setActive(f)
    setFiltered(f === 'All' ? workers : workers.filter(w => w.profession?.toLowerCase() === f.toLowerCase()))
  }

  return (
    <div ref={ref} className="page-container" style={{ background: 'var(--bg)' }}>
      <div style={{ padding: '32px 40px 16px' }}>
        <h1 className="sr" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 28, marginBottom: 4 }}>Workers</h1>
        <p className="sr d1" style={{ fontSize: 14, color: 'var(--muted)' }}>Find skilled professionals near you</p>
      </div>

      <div style={{ display: 'flex', gap: 8, padding: '8px 40px 16px', overflowX: 'auto', scrollbarWidth: 'none' }}>
        {PROFESSIONS.map(p => (
          <button key={p} onClick={() => applyFilter(p)} style={{
            background: active === p ? 'var(--mint)' : 'var(--surface)',
            color: active === p ? '#fff' : 'var(--ink)',
            border: `1px solid ${active === p ? 'var(--mint)' : 'var(--border)'}`,
            borderRadius: 100, padding: '7px 16px', fontSize: 13,
            fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
            whiteSpace: 'nowrap', transition: 'all 0.15s',
          }}>{p}</button>
        ))}
      </div>

      {loading && <p style={{ padding: '0 40px', fontSize: 14, color: 'var(--muted)' }}>Loading workers…</p>}
      {error   && <p style={{ padding: '0 40px', fontSize: 14, color: '#991b1b' }}>{error}</p>}

      <div style={{ padding: '0 40px 24px' }}>
        {filtered.map((w, i) => <WorkerCard key={w._id ?? i} worker={w} delay={i * 0.06} />)}
        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--muted)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔧</div>
            <p style={{ fontSize: 15 }}>No workers found for this category.</p>
          </div>
        )}
      </div>

      <div style={{ padding: '0 40px 40px' }}>
        <Link to="/worker-register" className="btn-outline" style={{ display: 'block', textAlign: 'center' }}>
          Register as a Worker
        </Link>
      </div>
    </div>
  )
}