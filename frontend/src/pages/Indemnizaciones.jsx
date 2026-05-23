import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Indemnizaciones() {
  const [indemnizaciones, setIndemnizaciones] = useState([])
  const [loading, setLoading] = useState(true)

  const moneda = (valor) =>
    `Q${Number(valor ?? 0).toLocaleString('es-GT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

  const cargarIndemnizaciones = async () => {
    try {
      const res = await fetch(`${API_URL}/indemnizaciones`)
      const json = await res.json()
      setIndemnizaciones(json.data)
    } catch (error) {
      console.error('Error cargando indemnizaciones:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarIndemnizaciones()
  }, [])

  const totalPendiente = indemnizaciones
    .filter((item) => item.estado === 'PENDIENTE')
    .reduce((acc, item) => acc + Number(item.monto_indemnizacion), 0)

  if (loading) {
    return <p>Cargando indemnizaciones...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Indemnizaciones</h1>
      </div>

      <div className="summary-bar">
        <article className="summary-card">
          <span>Total indemnizaciones</span>
          <strong>{indemnizaciones.length}</strong>
        </article>

        <article className="summary-card">
          <span>Pendientes</span>
          <strong>{indemnizaciones.filter((item) => item.estado === 'PENDIENTE').length}</strong>
        </article>

        <article className="summary-card">
          <span>Monto pendiente</span>
          <strong className="blue-text">{moneda(totalPendiente)}</strong>
        </article>

        <article className="summary-card">
          <span>Base cálculo</span>
          <strong>Salario x años</strong>
        </article>
      </div>

      <div className="panel">
        <h2>Historial de indemnizaciones</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Colaborador</th>
                <th>Fecha cálculo</th>
                <th>Salario base</th>
                <th>Años laborados</th>
                <th>Monto</th>
                <th>Motivo</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {indemnizaciones.map((item) => (
                <tr key={item.id_indemnizacion}>
                  <td>{item.codigo_empleado}</td>
                  <td>{item.colaborador}</td>
                  <td>{new Date(item.fecha_calculo).toLocaleDateString('es-GT')}</td>
                  <td>{moneda(item.salario_base)}</td>
                  <td>{Number(item.anios_laborados).toFixed(2)}</td>
                  <td>{moneda(item.monto_indemnizacion)}</td>
                  <td>{item.motivo}</td>
                  <td>
                    <span className="badge amber-bg">{item.estado}</span>
                  </td>
                </tr>
              ))}

              {indemnizaciones.length === 0 && (
                <tr>
                  <td colSpan="8">No hay indemnizaciones registradas.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
