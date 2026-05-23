import { useEffect, useMemo, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

const initialForm = {
  id_colaborador: '',
  periodo: 'Mayo 2026',
  horas: '',
  valor_hora: '',
  descripcion: ''
}

export default function HorasExtra() {
  const [colaboradores, setColaboradores] = useState([])
  const [horasExtra, setHorasExtra] = useState([])
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const cargarDatos = async () => {
    try {
      const [resColaboradores, resHoras] = await Promise.all([
        fetch(`${API_URL}/colaboradores`),
        fetch(`${API_URL}/horas-extra`)
      ])

      const colaboradoresJson = await resColaboradores.json()
      const horasJson = await resHoras.json()

      setColaboradores(colaboradoresJson.data)
      setHorasExtra(horasJson.data)
    } catch (error) {
      console.error('Error cargando horas extra:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarDatos()
  }, [])

  const montoTotal = useMemo(() => {
    return Number(form.horas || 0) * Number(form.valor_hora || 0)
  }, [form.horas, form.valor_hora])

  const moneda = (valor) =>
    `Q${Number(valor ?? 0).toLocaleString('es-GT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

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
      const res = await fetch(`${API_URL}/horas-extra`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id_colaborador: Number(form.id_colaborador),
          periodo: form.periodo,
          horas: Number(form.horas),
          valor_hora: Number(form.valor_hora),
          descripcion: form.descripcion
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudieron registrar las horas extra')
      }

      setMensaje(json.data.message)
      setForm(initialForm)
      await cargarDatos()
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p>Cargando horas extra...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Horas extra</h1>
      </div>

      {mensaje && <div className="alert-info">{mensaje}</div>}

      <div className="dashboard-grid">
        <form className="form-card" onSubmit={handleSubmit}>
          <h2 className="panel-title">Registrar horas extra</h2>

          <div className="form-grid single">
            <div className="form-group">
              <label>Colaborador</label>
              <select
                name="id_colaborador"
                value={form.id_colaborador}
                onChange={handleChange}
                required
              >
                <option value="">Seleccionar colaborador</option>
                {colaboradores.map((item) => (
                  <option key={item.id_colaborador} value={item.id_colaborador}>
                    {item.codigo_empleado} - {item.nombres} {item.apellidos} ({item.estado})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Período</label>
              <input
                name="periodo"
                value={form.periodo}
                onChange={handleChange}
                placeholder="Ej. Mayo 2026"
                required
              />
            </div>

            <div className="form-group">
              <label>Horas extra</label>
              <input
                type="number"
                step="0.01"
                name="horas"
                value={form.horas}
                onChange={handleChange}
                placeholder="8"
                required
              />
            </div>

            <div className="form-group">
              <label>Valor por hora</label>
              <input
                type="number"
                step="0.01"
                name="valor_hora"
                value={form.valor_hora}
                onChange={handleChange}
                placeholder="45"
                required
              />
            </div>

            <div className="form-group">
              <label>Monto total</label>
              <input value={moneda(montoTotal)} readOnly />
            </div>

            <div className="form-group">
              <label>Descripción</label>
              <input
                name="descripcion"
                value={form.descripcion}
                onChange={handleChange}
                placeholder="Ej. Horas extra por cierre de mes"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar horas extra'}
            </button>
          </div>
        </form>

        <div className="panel">
          <h2>Historial de horas extra</h2>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Colaborador</th>
                  <th>Estado</th>
                  <th>Período</th>
                  <th>Horas</th>
                  <th>Valor hora</th>
                  <th>Total</th>
                  <th>Descripción</th>
                </tr>
              </thead>

              <tbody>
                {horasExtra.map((item) => (
                  <tr key={item.id_hora_extra}>
                    <td>{item.colaborador}</td>
                    <td>
                      <span className={`badge ${item.estado === 'ACTIVO' ? 'green-bg' : 'red-bg'}`}>
                        {item.estado}
                      </span>
                    </td>
                    <td>{item.periodo}</td>
                    <td>{Number(item.horas).toFixed(2)}</td>
                    <td>{moneda(item.valor_hora)}</td>
                    <td>{moneda(item.monto_total)}</td>
                    <td>{item.descripcion}</td>
                  </tr>
                ))}

                {horasExtra.length === 0 && (
                  <tr>
                    <td colSpan="7">No hay horas extra registradas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
