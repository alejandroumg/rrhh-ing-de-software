import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

const initialForm = {
  nombre: '',
  descripcion: '',
  porcentaje: ''
}

export default function Prestaciones() {
  const [prestaciones, setPrestaciones] = useState([])
  const [loading, setLoading] = useState(true)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [saving, setSaving] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const cargarPrestaciones = async () => {
    try {
      const res = await fetch(`${API_URL}/prestaciones`)
      const json = await res.json()
      setPrestaciones(json.data)
    } catch (error) {
      console.error('Error cargando prestaciones:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarPrestaciones()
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
    setMensaje('')

    try {
      const res = await fetch(`${API_URL}/prestaciones`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          nombre: form.nombre,
          descripcion: form.descripcion,
          porcentaje: Number(form.porcentaje)
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo crear la prestación')
      }

      setForm(initialForm)
      setMostrarForm(false)
      setMensaje(json.data.message)
      await cargarPrestaciones()
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setSaving(false)
    }
  }

  const cambiarEstado = async (prestacion) => {
    const estadoActual = Number(prestacion.estado)
    const nuevoEstado = estadoActual === 1 ? 0 : 1

    const confirmar = window.confirm(
      nuevoEstado === 1
        ? '¿Deseas activar esta prestación?'
        : '¿Deseas desactivar esta prestación?'
    )

    if (!confirmar) return

    try {
      const res = await fetch(`${API_URL}/prestaciones/${prestacion.id_prestacion}/estado`, {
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
      await cargarPrestaciones()
    } catch (error) {
      setMensaje(error.message)
    }
  }

  if (loading) {
    return <p>Cargando prestaciones...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Gestión de prestaciones</h1>

        <button className="btn btn-primary" onClick={() => setMostrarForm(!mostrarForm)}>
          {mostrarForm ? 'Cancelar' : 'Nueva prestación'}
        </button>
      </div>

      {mensaje && <div className="alert-info">{mensaje}</div>}

      {mostrarForm && (
        <form className="form-card form-margin" onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Nombre</label>
              <input
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej. Seguro médico"
                required
              />
            </div>

            <div className="form-group">
              <label>Porcentaje</label>
              <input
                type="number"
                step="0.01"
                name="porcentaje"
                value={form.porcentaje}
                onChange={handleChange}
                placeholder="2.50"
                required
              />
            </div>

            <div className="form-group full">
              <label>Descripción</label>
              <input
                name="descripcion"
                value={form.descripcion}
                onChange={handleChange}
                placeholder="Descripción de la prestación"
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={() => setMostrarForm(false)}>
              Cancelar
            </button>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar prestación'}
            </button>
          </div>
        </form>
      )}

      <div className="summary-bar">
        <article className="summary-card">
          <span>Total prestaciones</span>
          <strong>{prestaciones.length}</strong>
        </article>

        <article className="summary-card">
          <span>Prestaciones activas</span>
          <strong>{prestaciones.filter((item) => Number(item.estado) === 1).length}</strong>
        </article>

        <article className="summary-card">
          <span>Tipo principal</span>
          <strong className="blue-text">Laboral</strong>
        </article>

        <article className="summary-card">
          <span>Base cálculo</span>
          <strong>Salario</strong>
        </article>
      </div>

      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Prestación</th>
                <th>Descripción</th>
                <th>Porcentaje</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {prestaciones.map((item) => {
                const activa = Number(item.estado) === 1

                return (
                  <tr key={item.id_prestacion}>
                    <td>{item.nombre}</td>
                    <td>{item.descripcion}</td>
                    <td>{Number(item.porcentaje).toFixed(2)}%</td>
                    <td>
                      <span className={`badge ${activa ? 'green-bg' : 'red-bg'}`}>
                        {activa ? 'ACTIVA' : 'INACTIVA'}
                      </span>
                    </td>
                    <td>
                      <button
                        className={`btn btn-small ${activa ? 'btn-danger' : 'btn-success'}`}
                        onClick={() => cambiarEstado(item)}
                      >
                        {activa ? 'Desactivar' : 'Activar'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
