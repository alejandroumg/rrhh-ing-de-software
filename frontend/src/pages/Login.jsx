import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users } from 'lucide-react'

const API_URL = import.meta.env.VITE_API_URL

export default function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    correo: 'admin@rrhh.com',
    password: 'admin123'
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.message || 'No se pudo iniciar sesión')
      }

      localStorage.setItem('token', json.data.token)
      localStorage.setItem('usuario', JSON.stringify(json.data.usuario))

      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-logo">
          <Users size={28} />
        </div>

        <h1>RRHH Pro</h1>
        <p>Inicia sesión para continuar</p>

        {error && <div className="alert-error">{error}</div>}

        <div className="form-group">
          <label>Correo</label>
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary login-btn" disabled={loading}>
          {loading ? 'Ingresando...' : 'Iniciar sesión'}
        </button>

        <small className="login-help">
          Usuario demo: admin@rrhh.com / admin123
        </small>
      </form>
    </main>
  )
}
