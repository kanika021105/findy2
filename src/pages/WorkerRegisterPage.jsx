import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { workersAPI } from '../services/api'
import LocationButton from '../components/LocationButton'

const PROFESSIONS = ['Electrician', 'Plumber', 'Carpenter', 'Painter', 'Mechanic', 'Cleaner', 'Mason', 'Welder', 'AC Technician', 'Other']

export default function WorkerRegisterPage() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', phone: '', profession: PROFESSIONS[0], experience: '' })
  const [coords, setCoords]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg]         = useState({ type: '', text: '' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.experience) { setMsg({ type: 'error', text: 'Please fill all fields.' }); return }
    setLoading(true)
    try {
      await workersAPI.register({ ...form, lat: coords?.lat, lng: coords?.lng })
      setMsg({ type: 'success', text: 'Registered successfully! Redirecting…' })
      setTimeout(() => navigate('/workers'), 1200)
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message ?? 'Registration failed.' })
    } finally { setLoading(false) }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', background: 'var(--bg)' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ marginBottom: 20 }}>
          <Link to="/workers" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>← Back to Workers</Link>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 26, marginBottom: 4 }}>Register as Worker</h1>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>Showcase your skills to local clients.</p>

          {msg.text && <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>{msg.text}</div>}

          <form onSubmit={submit}>
            {[
              { name: 'name',       label: 'Full Name',          type: 'text', placeholder: 'Your name'   },
              { name: 'phone',      label: 'Phone',              type: 'tel',  placeholder: '9876543210'  },
              { name: 'experience', label: 'Experience (years)', type: 'number', placeholder: '3'         },
            ].map(({ name, label, type, placeholder }) => (
              <div key={name} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>{label}</label>
                <input className="input" name={name} type={type} placeholder={placeholder} value={form[name]} onChange={handle} />
              </div>
            ))}

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>Profession</label>
              <select className="select" name="profession" value={form.profession} onChange={handle}>
                {PROFESSIONS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 8 }}>Your Location</label>
              <LocationButton onLocation={setCoords} label="Capture My Location" />
            </div>

            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px' }}>
              {loading ? 'Registering…' : 'Register as Worker'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}