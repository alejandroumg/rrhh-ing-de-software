import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Auditoria() {
  const [auditoria, setAuditoria] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarAuditoria = async () => {
      try {
        const res = await fetch(`${API_URL}/auditoria`)
        const json = await res.json()
        setAuditoria(json.data)
      } catch (error) {
        console.error('Error cargando auditoría:', error)
      } finally {
        setLoading(false)
      }
    }

    cargarAuditoria()
  }, [])

  if (loading) {
    return <p>Cargando auditoría...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Auditoría del sistema</h1>
      </div>

      <div className="summary-bar">
        <article className="summary-card">
          <span>Eventos registrados</span>
          <strong>{auditoria.length}</strong>
        </article>

        <article className="summary-card">
          <span>Tipo de auditoría</span>
          <strong className="blue-text">Colaboradores</strong>
        </article>

        <article className="summary-card">
          <span>Origen</span>
          <strong>Trigger SQL</strong>
        </article>

        <article className="summary-card">
          <span>Estado</span>
          <strong>Activo</strong>
        </article>
      </div>

      <div className="panel">
        <h2>Historial de cambios</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Colaborador</th>
                <th>Estado anterior</th>
                <th>Estado nuevo</th>
                <th>Acción</th>
                <th>Fecha</th>
              </tr>
            </thead>

            <tbody>
              {auditoria.map((item) => (
                <tr key={item.id_auditoria}>
                  <td>{item.codigo_empleado}</td>
                  <td>{item.colaborador}</td>
                  <td>
                    <span className="badge green-bg">{item.estado_anterior}</span>
                  </td>
                  <td>
                    <span className="badge red-bg">{item.estado_nuevo}</span>
                  </td>
                  <td>{item.accion}</td>
                  <td>{new Date(item.fecha).toLocaleString('es-GT')}</td>
                </tr>
              ))}

              {auditoria.length === 0 && (
                <tr>
                  <td colSpan="6">No hay eventos de auditoría registrados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
