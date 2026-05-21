import { useEffect, useMemo, useState } from 'react'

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
  const [resumen, setResumen] = useState(null)
  const [detalle, setDetalle] = useState([])
  const [loading, setLoading] = useState(true)
  const [procesando, setProcesando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [departamentoFiltro, setDepartamentoFiltro] = useState('TODOS')

  const moneda = (valor) =>
    `Q${Number(valor ?? 0).toLocaleString('es-GT', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

  const cargarNomina = async (tipo = tipoNomina) => {
    setLoading(true)

    try {
      const [resResumen, resDetalle] = await Promise.all([
        fetch(`${API_URL}/nomina/resumen?tipo=${tipo}`),
        fetch(`${API_URL}/nomina/detalle?tipo=${tipo}`)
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

  useEffect(() => {
    cargarNomina(tipoNomina)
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
    setTipoNomina(tipo)
  }

  const procesarNomina = async () => {
    const config = NOMINAS[tipoNomina]

    const confirmar = window.confirm(`¿Deseas procesar la nómina ${config.label} de ${config.periodo}?`)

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
          periodo: config.periodo,
          fecha_inicio: config.fecha_inicio,
          fecha_fin: config.fecha_fin
        })
      })

      const json = await res.json()

      if (!json.ok) {
        throw new Error(json.error || 'No se pudo procesar la nómina')
      }

      setMensaje(json.data.message)
      await cargarNomina(tipoNomina)
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setProcesando(false)
    }
  }


  const exportarNomina = () => {
    const filas = [
      [`Nómina ${NOMINAS[tipoNomina].label}`],
      ['Periodo', NOMINAS[tipoNomina].periodo],
      ['Fecha de exportación', new Date().toLocaleString('es-GT')],
      [],
      ['Colaborador', 'Puesto', 'Departamento', 'Periodo', 'Salario base', 'Bonificación', 'IGSS', 'ISR', 'Neto', 'Estado'],
      ...detalleFiltrado.map((item) => [
        item.colaborador,
        item.puesto,
        item.departamento,
        item.periodo,
        item.salario_base,
        item.bonificacion,
        item.igss,
        item.isr,
        item.neto_pagar,
        item.estado
      ])
    ]

    const csv = filas
      .map((fila) =>
        fila.map((valor) => `"${String(valor ?? '').replaceAll('"', '""')}"`).join(';')
      )
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.download = `nomina_${tipoNomina.toLowerCase()}_rrhh_pro.csv`
    link.click()

    URL.revokeObjectURL(url)
  }

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">Gestión de nómina</h1>

        <div className="actions">
          <button className="btn" onClick={exportarNomina}>Exportar</button>
          <button className="btn btn-primary" onClick={procesarNomina} disabled={procesando}>
            {procesando ? 'Procesando...' : `Procesar ${NOMINAS[tipoNomina].label}`}
          </button>
        </div>
      </div>

      {mensaje && <div className="alert-info">{mensaje}</div>}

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
        <select>
          <option>{NOMINAS[tipoNomina].periodo}</option>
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
