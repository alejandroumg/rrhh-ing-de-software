import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

export default function Reportes() {
  const [reporte, setReporte] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cargarReporte = async () => {
      try {
        const res = await fetch(`${API_URL}/reportes/general`)
        const json = await res.json()
        setReporte(json.data)
      } catch (error) {
        console.error('Error cargando reporte:', error)
      } finally {
        setLoading(false)
      }
    }

    cargarReporte()
  }, [])

  const moneda = (valor) =>
    `Q${Number(valor ?? 0).toLocaleString('es-GT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

  const exportarReporte = () => {
    if (!reporte) return

    const filas = [
      ['Reporte general RRHH Pro'],
      ['Fecha de exportación', new Date().toLocaleString('es-GT')],
      [],
      ['Sección', 'Indicador', 'Valor'],
      ['Colaboradores', 'Total colaboradores', reporte.colaboradores.total_colaboradores],
      ['Colaboradores', 'Activos', reporte.colaboradores.activos],
      ['Colaboradores', 'Inactivos', reporte.colaboradores.inactivos],
      ['Nómina', 'Salarios brutos', reporte.nomina.salarios_brutos],
      ['Nómina', 'IGSS laboral', reporte.nomina.igss_laboral],
      ['Nómina', 'ISR total', reporte.nomina.isr_total],
      ['Nómina', 'Neto a pagar', reporte.nomina.neto_pagar],
      ['Nómina', 'Pagos realizados', reporte.nomina.pagos_realizados],
      ['Nómina', 'Pagos pendientes', reporte.nomina.pagos_pendientes],
      ['Prestaciones', 'Total prestaciones', reporte.prestaciones.total_prestaciones],
      ['Prestaciones', 'Prestaciones activas', reporte.prestaciones.prestaciones_activas]
    ]

    const csv = filas.map((fila) => fila.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = 'reporte_rrhh_pro.csv'
    link.click()

    URL.revokeObjectURL(url)
  }

  if (loading) {
    return <p>Cargando reportes...</p>
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Reportes</h1>

        <button className="btn btn-primary" onClick={exportarReporte}>
          Exportar reporte
        </button>
      </div>

      <div className="summary-bar">
        <article className="summary-card">
          <span>Total colaboradores</span>
          <strong>{reporte?.colaboradores?.total_colaboradores ?? 0}</strong>
        </article>

        <article className="summary-card">
          <span>Colaboradores activos</span>
          <strong className="blue-text">{reporte?.colaboradores?.activos ?? 0}</strong>
        </article>

        <article className="summary-card">
          <span>Colaboradores inactivos</span>
          <strong>{reporte?.colaboradores?.inactivos ?? 0}</strong>
        </article>

        <article className="summary-card">
          <span>Prestaciones activas</span>
          <strong>{reporte?.prestaciones?.prestaciones_activas ?? 0}</strong>
        </article>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <h2>Resumen de nómina</h2>

          <div className="kpi-row">
            <span>Salarios brutos</span>
            <strong>{moneda(reporte?.nomina?.salarios_brutos)}</strong>
          </div>

          <div className="kpi-row">
            <span>IGSS laboral</span>
            <strong>{moneda(reporte?.nomina?.igss_laboral)}</strong>
          </div>

          <div className="kpi-row">
            <span>ISR total</span>
            <strong>{moneda(reporte?.nomina?.isr_total)}</strong>
          </div>

          <div className="kpi-row">
            <span>Neto a pagar</span>
            <strong>{moneda(reporte?.nomina?.neto_pagar)}</strong>
          </div>
        </div>

        <div className="panel">
          <h2>Estado de pagos</h2>

          <div className="kpi-row">
            <span>Pagos realizados</span>
            <strong>{reporte?.nomina?.pagos_realizados ?? 0}</strong>
          </div>

          <div className="kpi-row">
            <span>Pagos pendientes</span>
            <strong>{reporte?.nomina?.pagos_pendientes ?? 0}</strong>
          </div>

          <div className="kpi-row">
            <span>Total prestaciones</span>
            <strong>{reporte?.prestaciones?.total_prestaciones ?? 0}</strong>
          </div>

          <div className="kpi-row">
            <span>Estado general</span>
            <strong className="blue-text">Operativo</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
