import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

const initialForm = {
  nombre: '',
  correo: '',
  password: '',
  rol: 'CONSULTA'
}

export default function Admin() {
  const [usuarios, setUsuarios] = useState([])
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const cargarUsuarios = async () => {
    try {
      const res = await fetch(`${API_URL}/usuarios`)
      const json = await res.json()
      setUsuarios(json.data)
    } catch (error) {
      console.error('Error cargando usuarios:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarUsuarios()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      const res = await fetch(`${API_URL}/usuarios`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo crear el usuario')
      }

      setForm(initialForm)
      cargarUsuarios()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p>Cargando módulo administrativo...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Módulo Administrativo</h1>
      </div>

      <div className="dashboard-grid">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2 className="panel-title">Crear usuario</h2>

          {error && <div className="alert-error">{error}</div>}

          <div className="form-grid single">
            <div className="form-group">
              <label>Nombre</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej. Usuario RRHH"
                required
              />
            </div>

            <div className="form-group">
              <label>Correo</label>
              <input
                type="email"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                placeholder="usuario@rrhh.com"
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
                placeholder="********"
                required
              />
            </div>

            <div className="form-group">
              <label>Rol</label>
              <select name="rol" value={form.rol} onChange={handleChange}>
                <option value="ADMIN">Administrador</option>
                <option value="RRHH">RRHH</option>
                <option value="CONSULTA">Consulta</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar usuario'}
            </button>
          </div>
        </form>

        <div className="panel">
          <h2>Usuarios del sistema</h2>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.map((item) => (
                  <tr key={item.id_usuario}>
                    <td>{item.nombre}</td>
                    <td>{item.correo}</td>
                    <td>
                      <span className="badge blue-bg">{item.rol}</span>
                    </td>
                    <td>
                      <span className={`badge ${item.estado === 1 ? 'green-bg' : 'red-bg'}`}>
                        {item.estado === 1 ? 'ACTIVO' : 'INACTIVO'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
