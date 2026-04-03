import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { vendorsAPI } from '../services/api'

const SHOP_TYPES = ['Food & Beverages', 'Clothing & Accessories', 'Electronics', 'Grocery', 'Services', 'Handicrafts', 'Other']

export default function VendorRegisterPage() {
  const navigate = useNavigate()
  const [form, setForm]       = useState({ name: '', phone: '', shopType: SHOP_TYPES[0] })
  const [loading, setLoading] = useState(false)
  const [msg, setMsg]         = useState({ type: '', text: '' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) { setMsg({ type: 'error', text: 'Please fill all fields.' }); return }
    setLoading(true)
    try {
      await vendorsAPI.register(form)
      setMsg({ type: 'success', text: 'Shop registered! Redirecting to dashboard…' })
      setTimeout(() => navigate('/vendor-dashboard'), 1200)
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message ?? 'Registration failed.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', background: 'var(--bg)' }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ marginBottom: 20 }}>
          <Link to="/vendors" style={{ fontSize: 13, color: 'var(--muted)', textDecoration: 'none' }}>← Back to Vendors</Link>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 26, marginBottom: 4 }}>Register as Vendor</h1>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>Set up your shop on Findy and reach local explorers.</p>

          {msg.text && <div className={msg.type === 'success' ? 'alert-success' : 'alert-error'}>{msg.text}</div>}

          <form onSubmit={submit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>Shop Name</label>
              <input className="input" name="name" placeholder="My Shop" value={form.name} onChange={handle} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>Phone</label>
              <input className="input" name="phone" type="tel" placeholder="9876543210" value={form.phone} onChange={handle} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>Shop Type</label>
              <select className="select" name="shopType" value={form.shopType} onChange={handle}>
                {SHOP_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px' }}>
              {loading ? 'Registering…' : 'Register Shop'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}