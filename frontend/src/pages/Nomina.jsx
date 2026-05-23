import { useEffect, useMemo, useState } from 'react'
import ExcelJS from 'exceljs'
import { saveAs } from 'file-saver'

const API_URL = import.meta.env.VITE_API_URL

const NOMINAS = {
  MENSUAL: {
    label: 'Mensual',
    periodo: 'Junio 2026',
    fecha_inicio: '2026-06-01',
    fecha_fin: '2026-06-30'
  },
  QUINCENAL: {
    label: 'Quincenal',
    periodo: 'Segunda quincena junio 2026',
    fecha_inicio: '2026-06-16',
    fecha_fin: '2026-06-30'
  },
  SEMANAL: {
    label: 'Semanal',
    periodo: 'Semana 1 julio 2026',
    fecha_inicio: '2026-07-01',
    fecha_fin: '2026-07-07'
  }
}

export default function Nomina() {
  const [tipoNomina, setTipoNomina] = useState('MENSUAL')
  const [periodos, setPeriodos] = useState([])
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState('')
  const [mostrarProcesar, setMostrarProcesar] = useState(false)
  const [formProceso, setFormProceso] = useState({
    periodo: NOMINAS.MENSUAL.periodo,
    fecha_inicio: NOMINAS.MENSUAL.fecha_inicio,
    fecha_fin: NOMINAS.MENSUAL.fecha_fin
  })
  const [resumen, setResumen] = useState(null)
  const [detalle, setDetalle] = useState([])
  const [loading, setLoading] = useState(true)
  const [procesando, setProcesando] = useState(false)
  const [pagando, setPagando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [departamentoFiltro, setDepartamentoFiltro] = useState('TODOS')

  const moneda = (valor) =>
    `Q${Number(valor ?? 0).toLocaleString('es-GT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

  const cargarNomina = async (tipo = tipoNomina, periodo = periodoSeleccionado) => {
    setLoading(true)

    try {
      const periodoQuery = periodo ? `&periodo=${encodeURIComponent(periodo)}` : ''

      const [resResumen, resDetalle] = await Promise.all([
        fetch(`${API_URL}/nomina/resumen?tipo=${tipo}${periodoQuery}`),
        fetch(`${API_URL}/nomina/detalle?tipo=${tipo}${periodoQuery}`)
      ])

      const resumenJson = await resResumen.json()
      const detalleJson = await resDetalle.json()

      setResumen(resumenJson.data)
      setDetalle(detalleJson.data)
    } catch (error) {
      console.error('Error cargando nómina:', error)
    } finally {
      setLoading(false)
    }
  }

  const cargarPeriodos = async (tipo, periodoPreferido = '') => {
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/nomina/periodos?tipo=${tipo}`)
      const json = await res.json()

      const lista = json.data.map((item) => item.periodo)
      setPeriodos(lista)

      const periodoInicial =
        periodoPreferido && lista.includes(periodoPreferido)
          ? periodoPreferido
          : lista[0] || ''

      setPeriodoSeleccionado(periodoInicial)
      await cargarNomina(tipo, periodoInicial)
    } catch (error) {
      console.error('Error cargando períodos:', error)
      setPeriodos([])
      setPeriodoSeleccionado('')
      await cargarNomina(tipo, '')
    }
  }

  useEffect(() => {
    cargarPeriodos(tipoNomina)
  }, [tipoNomina])

  const departamentos = useMemo(() => {
    const lista = detalle.map((item) => item.departamento).filter(Boolean)
    return [...new Set(lista)]
  }, [detalle])

  const detalleFiltrado = useMemo(() => {
    return detalle.filter((item) => {
      const texto = `${item.colaborador} ${item.puesto} ${item.departamento} ${item.periodo}`.toLowerCase()
      const coincideBusqueda = texto.includes(busqueda.toLowerCase())
      const coincideDepartamento =
        departamentoFiltro === 'TODOS' || item.departamento === departamentoFiltro

      return coincideBusqueda && coincideDepartamento
    })
  }, [detalle, busqueda, departamentoFiltro])

  const cambiarTipo = (tipo) => {
    setMensaje('')
    setBusqueda('')
    setDepartamentoFiltro('TODOS')
    setMostrarProcesar(false)
    setFormProceso({
      periodo: NOMINAS[tipo].periodo,
      fecha_inicio: NOMINAS[tipo].fecha_inicio,
      fecha_fin: NOMINAS[tipo].fecha_fin
    })
    setTipoNomina(tipo)
  }

  const cambiarPeriodo = async (periodo) => {
    setPeriodoSeleccionado(periodo)
    setMensaje('')
    setBusqueda('')
    setDepartamentoFiltro('TODOS')
    await cargarNomina(tipoNomina, periodo)
  }

  const handleProcesoChange = (e) => {
    const { name, value } = e.target

    setFormProceso({
      ...formProceso,
      [name]: value
    })
  }

  const procesarNomina = async (e) => {
    e.preventDefault()

    const confirmar = window.confirm(
      `¿Deseas procesar la nómina ${NOMINAS[tipoNomina].label} del período ${formProceso.periodo}?`
    )

    if (!confirmar) return

    setProcesando(true)
    setMensaje('')

    try {
      const res = await fetch(`${API_URL}/nomina/procesar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          tipo_nomina: tipoNomina,
          periodo: formProceso.periodo,
          fecha_inicio: formProceso.fecha_inicio,
          fecha_fin: formProceso.fecha_fin
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo procesar la nómina')
      }

      setMensaje(json.data.message)
      setMostrarProcesar(false)
      await cargarPeriodos(tipoNomina, formProceso.periodo)
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setProcesando(false)
    }
  }


  const pagarNomina = async () => {
    if (!periodoSeleccionado) {
      setMensaje('Selecciona un período antes de pagar la nómina')
      return
    }

    const confirmar = window.confirm(
      `¿Deseas marcar como pagada la nómina ${NOMINAS[tipoNomina].label} del período ${periodoSeleccionado}?`
    )

    if (!confirmar) return

    setPagando(true)
    setMensaje('')

    try {
      const res = await fetch(`${API_URL}/nomina/pagar`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          tipo_nomina: tipoNomina,
          periodo: periodoSeleccionado
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo pagar la nómina')
      }

      setMensaje(json.data.message)
      await cargarNomina(tipoNomina, periodoSeleccionado)
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setPagando(false)
    }
  }

  const exportarNomina = async () => {
    const workbook = new ExcelJS.Workbook()
    const sheet = workbook.addWorksheet(`Nómina ${NOMINAS[tipoNomina].label}`)

    sheet.mergeCells('A1:J1')
    sheet.getCell('A1').value = `Nómina ${NOMINAS[tipoNomina].label} - RRHH Pro`
    sheet.getCell('A1').font = { bold: true, size: 16, color: { argb: 'FFFFFFFF' } }
    sheet.getCell('A1').fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF185FA5' }
    }
    sheet.getCell('A1').alignment = { horizontal: 'center' }

    sheet.addRow([])
    sheet.addRow(['Periodo', periodoSeleccionado || 'Sin período'])
    sheet.addRow(['Fecha de exportación', new Date().toLocaleString('es-GT')])
    sheet.addRow([])

    const header = sheet.addRow([
      'Colaborador',
      'Puesto',
      'Departamento',
      'Periodo',
      'Salario base',
      'Bonificación',
      'IGSS',
      'ISR',
      'Neto',
      'Estado'
    ])

    header.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF1D4ED8' }
      }
      cell.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      }
    })

    detalleFiltrado.forEach((item) => {
      const row = sheet.addRow([
        item.colaborador,
        item.puesto,
        item.departamento,
        item.periodo,
        Number(item.salario_base),
        Number(item.bonificacion),
        Number(item.igss),
        Number(item.isr),
        Number(item.neto_pagar),
        item.estado
      ])

      row.eachCell((cell) => {
        cell.alignment = { vertical: 'middle', wrapText: true }
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        }
      })

      row.getCell(5).numFmt = '"Q"#,##0.00'
      row.getCell(6).numFmt = '"Q"#,##0.00'
      row.getCell(7).numFmt = '"Q"#,##0.00'
      row.getCell(8).numFmt = '"Q"#,##0.00'
      row.getCell(9).numFmt = '"Q"#,##0.00'
    })

    sheet.addRow([])
    const totalRow = sheet.addRow([
      '',
      '',
      '',
      'Totales',
      Number(resumen?.salarios_brutos ?? 0),
      '',
      Number(resumen?.igss_laboral ?? 0),
      '',
      Number(resumen?.neto_pagar ?? 0),
      ''
    ])

    totalRow.eachCell((cell) => {
      cell.font = { bold: true }
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFE6F1FB' }
      }
      cell.border = {
        top: { style: 'thin' },
        bottom: { style: 'thin' }
      }
    })

    totalRow.getCell(5).numFmt = '"Q"#,##0.00'
    totalRow.getCell(7).numFmt = '"Q"#,##0.00'
    totalRow.getCell(9).numFmt = '"Q"#,##0.00'

    sheet.columns.forEach((column) => {
      let maxLength = 12
      column.eachCell({ includeEmpty: true }, (cell) => {
        const value = cell.value ? cell.value.toString() : ''
        maxLength = Math.max(maxLength, value.length + 2)
      })
      column.width = Math.min(maxLength, 35)
    })

    sheet.views = [{ state: 'frozen', ySplit: 6 }]

    const buffer = await workbook.xlsx.writeBuffer()
    const blob = new Blob([buffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })

    saveAs(blob, `nomina_${tipoNomina.toLowerCase()}_${periodoSeleccionado || 'sin_periodo'}_rrhh_pro.xlsx`)
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Gestión de nómina</h1>

        <div className="actions">
          <button className="btn" onClick={exportarNomina}>
            Exportar
          </button>

          <button
            className="btn btn-success"
            onClick={pagarNomina}
            disabled={pagando || !periodoSeleccionado}
          >
            {pagando ? 'Pagando...' : 'Pagar nómina'}
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setMostrarProcesar(!mostrarProcesar)}
            disabled={procesando}
          >
            {mostrarProcesar ? 'Cancelar proceso' : `Procesar ${NOMINAS[tipoNomina].label}`}
          </button>
        </div>
      </div>

      {mensaje && <div className="alert-info">{mensaje}</div>}

      {mostrarProcesar && (
        <form className="form-card form-margin" onSubmit={procesarNomina}>
          <div className="form-grid">
            <div className="form-group">
              <label>Período</label>
              <input
                name="periodo"
                value={formProceso.periodo}
                onChange={handleProcesoChange}
                placeholder="Ej. Julio 2026"
                required
              />
            </div>

            <div className="form-group">
              <label>Tipo de nómina</label>
              <input value={NOMINAS[tipoNomina].label} readOnly />
            </div>

            <div className="form-group">
              <label>Fecha inicio</label>
              <input
                type="date"
                name="fecha_inicio"
                value={formProceso.fecha_inicio}
                onChange={handleProcesoChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Fecha fin</label>
              <input
                type="date"
                name="fecha_fin"
                value={formProceso.fecha_fin}
                onChange={handleProcesoChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={() => setMostrarProcesar(false)}>
              Cancelar
            </button>

            <button type="submit" className="btn btn-primary" disabled={procesando}>
              {procesando ? 'Procesando...' : 'Confirmar proceso'}
            </button>
          </div>
        </form>
      )}

      <div className="tabs">
        {Object.entries(NOMINAS).map(([tipo, item]) => (
          <button
            key={tipo}
            className={`tab ${tipoNomina === tipo ? 'active' : ''}`}
            onClick={() => cambiarTipo(tipo)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="summary-bar">
        <article className="summary-card">
          <span>Salarios brutos</span>
          <strong>{moneda(resumen?.salarios_brutos)}</strong>
        </article>

        <article className="summary-card">
          <span>IGSS patronal</span>
          <strong>{moneda(resumen?.igss_patronal)}</strong>
        </article>

        <article className="summary-card">
          <span>IGSS laboral</span>
          <strong>{moneda(resumen?.igss_laboral)}</strong>
        </article>

        <article className="summary-card">
          <span>Neto a pagar</span>
          <strong className="blue-text">{moneda(resumen?.neto_pagar)}</strong>
        </article>
      </div>

      <div className="filters">
        <select
          value={periodoSeleccionado}
          onChange={(e) => cambiarPeriodo(e.target.value)}
        >
          {periodos.length === 0 && <option value="">Sin períodos</option>}

          {periodos.map((periodo) => (
            <option key={periodo} value={periodo}>
              {periodo}
            </option>
          ))}
        </select>

        <select
          value={departamentoFiltro}
          onChange={(e) => setDepartamentoFiltro(e.target.value)}
        >
          <option value="TODOS">Todos los depto.</option>
          {departamentos.map((depto) => (
            <option key={depto} value={depto}>
              {depto}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Buscar colaborador..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      <div className="panel">
        {loading ? (
          <p>Cargando nómina...</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Colaborador</th>
                  <th>Puesto</th>
                  <th>Departamento</th>
                  <th>Periodo</th>
                  <th>Salario base</th>
                  <th>Bonificación</th>
                  <th>IGSS</th>
                  <th>ISR</th>
                  <th>Neto</th>
                  <th>Estado</th>
                </tr>
              </thead>

              <tbody>
                {detalleFiltrado.map((item) => (
                  <tr key={item.id_detalle}>
                    <td>{item.colaborador}</td>
                    <td>{item.puesto}</td>
                    <td>{item.departamento}</td>
                    <td>{item.periodo}</td>
                    <td>{moneda(item.salario_base)}</td>
                    <td>{moneda(item.bonificacion)}</td>
                    <td>{moneda(item.igss)}</td>
                    <td>{moneda(item.isr)}</td>
                    <td>{moneda(item.neto_pagar)}</td>
                    <td>
                      <span className={`badge ${item.estado === 'PAGADO' ? 'green-bg' : 'amber-bg'}`}>
                        {item.estado}
                      </span>
                    </td>
                  </tr>
                ))}

                {detalleFiltrado.length === 0 && (
                  <tr>
                    <td colSpan="10">No se encontraron registros de nómina.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}
