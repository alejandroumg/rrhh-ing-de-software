import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

const initialForm = {
  codigo_empleado: '',
  nombres: '',
  apellidos: '',
  dpi: '',
  nit: '',
  telefono: '',
  correo: '',
  direccion: '',
  fecha_nacimiento: '',
  fecha_ingreso: '',
  id_puesto: '',
  tipo_contrato: 'INDEFINIDO',
  tipo_nomina: 'MENSUAL',
  salario_base: '',
  bonificacion: 250
}

const formatDateInput = (value) => {
  if (!value) return ''
  return String(value).slice(0, 10)
}

export default function AltaColaborador() {
  const navigate = useNavigate()
  const { id } = useParams()
  const editando = Boolean(id)

  const [puestos, setPuestos] = useState([])
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const resPuestos = await fetch(`${API_URL}/puestos`)
        const puestosJson = await resPuestos.json()
        setPuestos(puestosJson.data)

        if (editando) {
          const resColaborador = await fetch(`${API_URL}/colaboradores/${id}`)
          const colaboradorJson = await resColaborador.json()

          if (!colaboradorJson.ok) {
            throw new Error(colaboradorJson.message || 'No se pudo cargar el colaborador')
          }

          const data = colaboradorJson.data

          setForm({
            codigo_empleado: data.codigo_empleado || '',
            nombres: data.nombres || '',
            apellidos: data.apellidos || '',
            dpi: data.dpi || '',
            nit: data.nit || '',
            telefono: data.telefono || '',
            correo: data.correo || '',
            direccion: data.direccion || '',
            fecha_nacimiento: formatDateInput(data.fecha_nacimiento),
            fecha_ingreso: formatDateInput(data.fecha_ingreso),
            id_puesto: data.id_puesto || '',
            tipo_contrato: data.tipo_contrato || 'INDEFINIDO',
            tipo_nomina: data.tipo_nomina || 'MENSUAL',
            salario_base: data.salario_base || '',
            bonificacion: data.bonificacion || 250
          })
        }
      } catch (err) {
        setError(err.message)
      }
    }

    cargarDatos()
  }, [editando, id])

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'id_puesto') {
      const puesto = puestos.find((item) => item.id_puesto === Number(value))

      setForm({
        ...form,
        id_puesto: value,
        salario_base: puesto?.salario_base ?? ''
      })

      return
    }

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
      const url = editando
        ? `${API_URL}/colaboradores/${id}`
        : `${API_URL}/colaboradores`

      const method = editando ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...form,
          id_puesto: Number(form.id_puesto),
          salario_base: Number(form.salario_base),
          bonificacion: Number(form.bonificacion)
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo guardar el colaborador')
      }

      navigate('/colaboradores')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">
          {editando ? 'Editar colaborador' : 'Alta de colaborador'}
        </h1>

        <button className="btn" onClick={() => navigate('/colaboradores')}>
          Volver
        </button>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <div className="alert-error">{error}</div>}

        <div className="form-grid">
          <div className="section-label">Datos personales</div>

          <div className="form-group">
            <label>Código empleado</label>
            <input name="codigo_empleado" value={form.codigo_empleado} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>DPI</label>
            <input name="dpi" value={form.dpi} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Nombres</label>
            <input name="nombres" value={form.nombres} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Apellidos</label>
            <input name="apellidos" value={form.apellidos} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>NIT</label>
            <input name="nit" value={form.nit} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Teléfono</label>
            <input name="telefono" value={form.telefono} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Correo</label>
            <input type="email" name="correo" value={form.correo} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Fecha nacimiento</label>
            <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange} />
          </div>

          <div className="form-group full">
            <label>Dirección</label>
            <input name="direccion" value={form.direccion} onChange={handleChange} />
          </div>

          <div className="section-label">Datos laborales</div>

          <div className="form-group">
            <label>Fecha ingreso</label>
            <input type="date" name="fecha_ingreso" value={form.fecha_ingreso} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Puesto</label>
            <select name="id_puesto" value={form.id_puesto} onChange={handleChange} required>
              <option value="">Seleccionar puesto</option>
              {puestos.map((puesto) => (
                <option key={puesto.id_puesto} value={puesto.id_puesto}>
                  {puesto.puesto} - {puesto.departamento}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Tipo contrato</label>
            <select name="tipo_contrato" value={form.tipo_contrato} onChange={handleChange}>
              <option value="INDEFINIDO">Indefinido</option>
              <option value="TEMPORAL">Temporal</option>
              <option value="POR_OBRA">Por obra</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tipo nómina</label>
            <select name="tipo_nomina" value={form.tipo_nomina} onChange={handleChange}>
              <option value="MENSUAL">Mensual</option>
              <option value="QUINCENAL">Quincenal</option>
              <option value="SEMANAL">Semanal</option>
            </select>
          </div>

          <div className="form-group">
            <label>Salario base</label>
            <input type="number" name="salario_base" value={form.salario_base} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Bonificación</label>
            <input type="number" name="bonificacion" value={form.bonificacion} onChange={handleChange} />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn" onClick={() => navigate('/colaboradores')}>
            Cancelar
          </button>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Guardando...' : editando ? 'Actualizar colaborador' : 'Guardar colaborador'}
          </button>
        </div>
      </form>
    </section>
  )
}
