import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Indicadores() {
  const [indicadores, setIndicadores] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarIndicadores = async () => {
      try {
        const res = await fetch(`${API_URL}/indicadores`)
        const json = await res.json()
        setIndicadores(json.data)
      } catch (error) {
        console.error('Error cargando indicadores:', error)
      } finally {
        setLoading(false)
      }
    }

    cargarIndicadores()
  }, [])

  if (loading) {
    return <p>Cargando indicadores...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Indicadores de productividad</h1>

        <select className="select-small">
          <option>Mayo 2026</option>
        </select>
      </div>

      <div className="summary-bar">
        <article className="summary-card">
          <span>Índice productividad</span>
          <strong className="blue-text">{indicadores?.productividad_general}%</strong>
          <small className="green">+4% vs mes anterior</small>
        </article>

        <article className="summary-card">
          <span>Tasa de rotación</span>
          <strong>{indicadores?.tasa_rotacion}%</strong>
          <small className="green">Estable</small>
        </article>

        <article className="summary-card">
          <span>Ausentismo</span>
          <strong>{indicadores?.ausentismo}%</strong>
          <small className="red">Requiere seguimiento</small>
        </article>

        <article className="summary-card">
          <span>Colaboradores activos</span>
          <strong>{indicadores?.colaboradores?.activos ?? 0}</strong>
          <small>Total: {indicadores?.colaboradores?.total ?? 0}</small>
        </article>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <h2>Productividad por área</h2>

          {indicadores?.productividad_por_area?.map((item) => (
            <div className="bar-row" key={item.departamento}>
              <span>{item.departamento}</span>
              <div className="bar-bg">
                <div
                  className="bar-fill"
                  style={{ width: `${item.productividad}%` }}
                />
              </div>
              <strong>{item.productividad}%</strong>
            </div>
          ))}
        </div>

        <div className="panel">
          <h2>KPIs clave</h2>

          <div className="kpi-row">
            <span>Nuevas contrataciones</span>
            <strong>3</strong>
          </div>

          <div className="kpi-row">
            <span>Bajas registradas</span>
            <strong>{indicadores?.colaboradores?.inactivos ?? 0}</strong>
          </div>

          <div className="kpi-row">
            <span>Días promedio contratación</span>
            <strong>18 días</strong>
          </div>

          <div className="kpi-row">
            <span>Horas extras registradas</span>
            <strong>142 h</strong>
          </div>

          <div className="kpi-row">
            <span>Satisfacción interna</span>
            <strong>4.2 / 5</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
