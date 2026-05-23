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
  const [editandoId, setEditandoId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [mensaje, setMensaje] = useState('')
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

  const limpiarFormulario = () => {
    setForm(initialForm)
    setEditandoId(null)
    setError('')
    setMensaje('')
  }

  const editarUsuario = (usuario) => {
    setEditandoId(usuario.id_usuario)
    setForm({
      nombre: usuario.nombre,
      correo: usuario.correo,
      password: '',
      rol: usuario.rol
    })
    setMensaje('')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMensaje('')

    try {
      const url = editandoId
        ? `${API_URL}/usuarios/${editandoId}`
        : `${API_URL}/usuarios`

      const method = editandoId ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo guardar el usuario')
      }

      setMensaje(json.data.message)
      limpiarFormulario()
      await cargarUsuarios()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const cambiarEstado = async (usuario) => {
    const activo = Number(usuario.estado) === 1
    const nuevoEstado = activo ? 0 : 1

    const confirmar = window.confirm(
      activo ? '¿Deseas desactivar este usuario?' : '¿Deseas activar este usuario?'
    )

    if (!confirmar) return

    try {
      const res = await fetch(`${API_URL}/usuarios/${usuario.id_usuario}/estado`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          estado: nuevoEstado
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo cambiar el estado')
      }

      setMensaje(json.data.message)
      await cargarUsuarios()
    } catch (error) {
      alert(error.message)
    }
  }

  const eliminarUsuario = async (usuario) => {
    const confirmar = window.confirm('¿Deseas eliminar lógicamente este usuario?')

    if (!confirmar) return

    try {
      const res = await fetch(`${API_URL}/usuarios/${usuario.id_usuario}`, {
        method: 'DELETE'
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo eliminar el usuario')
      }

      setMensaje(json.data.message)
      await cargarUsuarios()
    } catch (error) {
      alert(error.message)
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

      {mensaje && <div className="alert-info">{mensaje}</div>}

      <div className="dashboard-grid">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2 className="panel-title">
            {editandoId ? 'Editar usuario' : 'Crear usuario'}
          </h2>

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
                placeholder={editandoId ? 'Dejar vacío para no cambiar' : '********'}
                required={!editandoId}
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
            {editandoId && (
              <button type="button" className="btn" onClick={limpiarFormulario}>
                Cancelar edición
              </button>
            )}

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving
                ? 'Guardando...'
                : editandoId
                  ? 'Actualizar usuario'
                  : 'Guardar usuario'}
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
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {usuarios.map((item) => {
                  const activo = Number(item.estado) === 1

                  return (
                    <tr key={item.id_usuario}>
                      <td>{item.nombre}</td>
                      <td>{item.correo}</td>
                      <td>
                        <span className="badge blue-bg">{item.rol}</span>
                      </td>
                      <td>
                        <span className={`badge ${activo ? 'green-bg' : 'red-bg'}`}>
                          {activo ? 'ACTIVO' : 'INACTIVO'}
                        </span>
                      </td>
                      <td>
                        <div className="action-group">
                          <button className="btn btn-small" onClick={() => editarUsuario(item)}>
                            Editar
                          </button>

                          <button
                            className={`btn btn-small ${activo ? 'btn-danger' : 'btn-success'}`}
                            onClick={() => cambiarEstado(item)}
                          >
                            {activo ? 'Desactivar' : 'Activar'}
                          </button>

                          <button className="btn btn-danger btn-small" onClick={() => eliminarUsuario(item)}>
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
