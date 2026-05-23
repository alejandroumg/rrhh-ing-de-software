import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

export default function Colaboradores() {
  const navigate = useNavigate()
  const [colaboradores, setColaboradores] = useState([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [estadoFiltro, setEstadoFiltro] = useState('TODOS')
  const [mensaje, setMensaje] = useState('')

  const cargarColaboradores = async () => {
    try {
      const res = await fetch(`${API_URL}/colaboradores`)
      const json = await res.json()
      setColaboradores(json.data)
    } catch (error) {
      console.error('Error cargando colaboradores:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarColaboradores()
  }, [])

  const colaboradoresFiltrados = useMemo(() => {
    return colaboradores.filter((item) => {
      const texto = `${item.codigo_empleado} ${item.nombres} ${item.apellidos} ${item.correo}`.toLowerCase()
      const coincideBusqueda = texto.includes(busqueda.toLowerCase())
      const coincideEstado = estadoFiltro === 'TODOS' || item.estado === estadoFiltro

      return coincideBusqueda && coincideEstado
    })
  }, [colaboradores, busqueda, estadoFiltro])

  const darBaja = async (id) => {
    const confirmar = window.confirm('¿Seguro que deseas dar de baja este colaborador?')
    if (!confirmar) return

    const motivo = window.prompt('Motivo de la baja:', 'Finalización de relación laboral')

    try {
      const res = await fetch(`${API_URL}/colaboradores/${id}/baja`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          motivo: motivo || 'Baja registrada desde el sistema'
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo dar de baja')
      }

      setMensaje(json.data.message)
      cargarColaboradores()
    } catch (error) {
      alert(error.message)
    }
  }

  const activar = async (id) => {
    const confirmar = window.confirm('¿Deseas activar este colaborador?')
    if (!confirmar) return

    try {
      const res = await fetch(`${API_URL}/colaboradores/${id}/activar`, {
        method: 'PATCH'
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo activar')
      }

      setMensaje(json.data.message)
      cargarColaboradores()
    } catch (error) {
      alert(error.message)
    }
  }

  const generarIndemnizacion = async (colaborador) => {
    const confirmar = window.confirm(
      `¿Deseas generar indemnización para ${colaborador.nombres} ${colaborador.apellidos}?`
    )

    if (!confirmar) return

    try {
      const res = await fetch(`${API_URL}/indemnizaciones`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id_colaborador: colaborador.id_colaborador,
          motivo: 'Baja laboral registrada'
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo generar la indemnización')
      }

      setMensaje(json.data.message)
    } catch (error) {
      alert(error.message)
    }
  }

  if (loading) {
    return <p>Cargando colaboradores...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Colaboradores</h1>

        <button className="btn btn-primary" onClick={() => navigate('/colaboradores/nuevo')}>
          Nuevo colaborador
        </button>
      </div>

      {mensaje && <div className="alert-info">{mensaje}</div>}

      <div className="filters">
        <input
          type="text"
          placeholder="Buscar colaborador..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select value={estadoFiltro} onChange={(e) => setEstadoFiltro(e.target.value)}>
          <option value="TODOS">Todos los estados</option>
          <option value="ACTIVO">Activos</option>
          <option value="INACTIVO">Inactivos</option>
        </select>
      </div>

      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Colaborador</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Fecha ingreso</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {colaboradoresFiltrados.map((item) => (
                <tr key={item.id_colaborador}>
                  <td>{item.codigo_empleado}</td>
                  <td>{item.nombres} {item.apellidos}</td>
                  <td>{item.correo}</td>
                  <td>{item.telefono}</td>
                  <td>{new Date(item.fecha_ingreso).toLocaleDateString('es-GT')}</td>
                  <td>
                    <span className={`badge ${item.estado === 'ACTIVO' ? 'green-bg' : 'red-bg'}`}>
                      {item.estado}
                    </span>
                  </td>
                  <td>
                    <div className="action-group">
                      <button
                        className="btn btn-small"
                        onClick={() => navigate(`/colaboradores/${item.id_colaborador}/editar`)}
                      >
                        Editar
                      </button>

                      {item.estado === 'ACTIVO' ? (
                        <button className="btn btn-danger btn-small" onClick={() => darBaja(item.id_colaborador)}>
                          Dar baja
                        </button>
                      ) : (
                        <>
                          <button className="btn btn-success btn-small" onClick={() => activar(item.id_colaborador)}>
                            Activar
                          </button>

                          <button className="btn btn-small btn-warning" onClick={() => generarIndemnizacion(item)}>
                            Indemnizar
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {colaboradoresFiltrados.length === 0 && (
                <tr>
                  <td colSpan="7">No se encontraron colaboradores.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
