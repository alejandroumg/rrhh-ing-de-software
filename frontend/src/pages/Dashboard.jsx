import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Dashboard() {
  const [resumen, setResumen] = useState(null)
  const [colaboradores, setColaboradores] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const [resDashboard, resColaboradores] = await Promise.all([
          fetch(`${API_URL}/dashboard/resumen`),
          fetch(`${API_URL}/colaboradores`)
        ])

        const dashboardJson = await resDashboard.json()
        const colaboradoresJson = await resColaboradores.json()

        setResumen(dashboardJson.data)
        setColaboradores(colaboradoresJson.data.slice(0, 4))
      } catch (error) {
        console.error('Error cargando dashboard:', error)
      } finally {
        setLoading(false)
      }
    }

    cargarDatos()
  }, [])

  if (loading) {
    return <p>Cargando dashboard...</p>
  }

  return (
    <section>
      <h1 className="page-title">Dashboard</h1>

      <div className="metrics">
        <article className="metric-card">
          <span>Total colaboradores</span>
          <strong>{resumen?.total_colaboradores ?? 0}</strong>
          <small className="green">Activos: {resumen?.colaboradores_activos ?? 0}</small>
        </article>

        <article className="metric-card">
          <span>Nómina mensual</span>
          <strong>Q{Number(resumen?.nomina_mensual ?? 0).toLocaleString('es-GT')}</strong>
          <small>Ciclo: mayo 2026</small>
        </article>

        <article className="metric-card">
          <span>Bajas del mes</span>
          <strong>{resumen?.bajas_mes ?? 0}</strong>
          <small className="red">Pagos pendientes: {resumen?.pagos_pendientes ?? 0}</small>
        </article>

        <article className="metric-card">
          <span>Productividad</span>
          <strong>{resumen?.productividad ?? 0}%</strong>
          <small className="green">Indicador general</small>
        </article>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <h2>Últimos colaboradores</h2>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Colaborador</th>
                  <th>Estado</th>
                  <th>Fecha ingreso</th>
                </tr>
              </thead>
              <tbody>
                {colaboradores.map((item) => (
                  <tr key={item.id_colaborador}>
                    <td>{item.nombres} {item.apellidos}</td>
                    <td>
                      <span className={`badge ${item.estado === 'ACTIVO' ? 'green-bg' : 'red-bg'}`}>
                        {item.estado}
                      </span>
                    </td>
                    <td>{new Date(item.fecha_ingreso).toLocaleDateString('es-GT')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <h2>Distribución por departamento</h2>

          {[
            ['Operaciones', 72, 52],
            ['Ventas', 55, 38],
            ['Finanzas', 30, 24],
            ['TI', 22, 18],
            ['RRHH', 20, 16],
          ].map(([name, width, total]) => (
            <div className="bar-row" key={name}>
              <span>{name}</span>
              <div className="bar-bg">
                <div className="bar-fill" style={{ width: `${width}%` }} />
              </div>
              <strong>{total}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
