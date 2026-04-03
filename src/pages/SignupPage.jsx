import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authcontext'
import { authAPI } from '../services/api'

const ROLES = [
  { value: 'explorer', label: 'Explorer — browse & discover' },
  { value: 'vendor',   label: ' Vendor — list your shop'      },
  { value: 'worker',   label: ' Worker — offer your skills'   },
]

export default function SignupPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()
  const [form, setForm]       = useState({ name: '', email: '', phone: '', password: '', role: 'explorer' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
  e.preventDefault()
  setError('')

  if (!form.name || !form.email || !form.phone || !form.password) {
    setError('Please fill all fields.')
    return
  }

  setLoading(true)

  try {
    // const { data } = await authAPI.register(form)

    const fakeData = {
      user: form,
      token: "dummy-token"
    }

    login(fakeData.user, fakeData.token)
    navigate('/home')

  } catch (err) {
    setError('Registration failed. Please try again.')
  } finally {
    setLoading(false)
  }
}

  const fields = [
    { name: 'name',     label: 'Full Name', type: 'text',     placeholder: 'Your name'       },
    { name: 'email',    label: 'Email',     type: 'email',    placeholder: 'you@email.com'   },
    { name: 'phone',    label: 'Phone',     type: 'tel',      placeholder: '9876543210'      },
    { name: 'password', label: 'Password',  type: 'password', placeholder: '••••••••'        },
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 20px', background: 'var(--bg)' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 28, color: 'var(--mint)', marginBottom: 8 }}>Findy</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 26, marginBottom: 4 }}>Create account</h1>
          <p style={{ fontSize: 14, color: 'var(--muted)' }}>Join the local discovery community</p>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 32 }}>
          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={submit}>
            {fields.map(({ name, label, type, placeholder }) => (
              <div key={name} style={{ marginBottom: 16 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>{label}</label>
                <input className="input" type={type} name={name} placeholder={placeholder} value={form[name]} onChange={handle} />
              </div>
            ))}

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--muted)', marginBottom: 6 }}>Role</label>
              <select className="select" name="role" value={form.role} onChange={handle}>
                {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </div>

            <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px' }}>
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--muted)', marginTop: 20 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--mint)', fontWeight: 500, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}