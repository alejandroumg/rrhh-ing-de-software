import { useEffect, useState } from 'react'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'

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

  const exportarReporte = async () => {
    if (!reporte) return

    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet('Reporte RRHH')

    sheet.mergeCells('A1:C1')
    sheet.getCell('A1').value = 'Reporte general - RRHH Pro'
    sheet.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FFFFFFFF' } }
    sheet.getCell('A1').fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF185FA5' }
    }
    sheet.getCell('A1').alignment = { horizontal: 'center' }

    sheet.addRow([])
    sheet.addRow(['Fecha de exportación', new Date().toLocaleString('es-GT')])
    sheet.addRow([])

    const header = sheet.addRow(['Sección', 'Indicador', 'Valor'])
    header.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF1D4ED8' }
      }
      cell.alignment = { horizontal: 'center' }
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      }
    })

    const filas = [
      ['Colaboradores', 'Total colaboradores', reporte.colaboradores.total_colaboradores],
      ['Colaboradores', 'Activos', reporte.colaboradores.activos],
      ['Colaboradores', 'Inactivos', reporte.colaboradores.inactivos],
      ['Nómina', 'Salarios brutos', moneda(reporte.nomina.salarios_brutos)],
      ['Nómina', 'IGSS laboral', moneda(reporte.nomina.igss_laboral)],
      ['Nómina', 'ISR total', moneda(reporte.nomina.isr_total)],
      ['Nómina', 'Neto a pagar', moneda(reporte.nomina.neto_pagar)],
      ['Nómina', 'Pagos realizados', reporte.nomina.pagos_realizados],
      ['Nómina', 'Pagos pendientes', reporte.nomina.pagos_pendientes],
      ['Prestaciones', 'Total prestaciones', reporte.prestaciones.total_prestaciones],
      ['Prestaciones', 'Prestaciones activas', reporte.prestaciones.prestaciones_activas]
    ]

    filas.forEach((fila) => {
      const row = sheet.addRow(fila)
      row.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        }
        cell.alignment = { vertical: 'middle', wrapText: true }
      })
    })

    sheet.columns.forEach((column) => {
      let maxLength = 12
      column.eachCell({ includeEmpty: true }, (cell) => {
        const value = cell.value ? cell.value.toString() : ''
        maxLength = Math.max(maxLength, value.length + 2)
      })
      column.width = maxLength
    })

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })

    saveAs(blob, 'reporte_rrhh_pro.xlsx')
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
