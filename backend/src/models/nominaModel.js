const pool = require('../config/db');

const obtenerResumenNomina = async (tipoNomina = 'MENSUAL') => {
  const [[resumen]] = await pool.query(`
    SELECT
      IFNULL(SUM(nd.salario_base), 0) AS salarios_brutos,
      IFNULL(SUM(nd.igss), 0) AS igss_laboral,
      IFNULL(SUM(nd.neto_pagar), 0) AS neto_pagar,
      COUNT(*) AS total_colaboradores
    FROM nomina_detalle nd
    INNER JOIN nominas n ON nd.id_nomina = n.id_nomina
    WHERE n.tipo_nomina = ?
  `, [tipoNomina]);

  return {
    ...resumen,
    igss_patronal: Number(resumen.salarios_brutos) * 0.1067
  };
};

const obtenerDetalleNomina = async (tipoNomina = 'MENSUAL') => {
  const [rows] = await pool.query(`
    SELECT
      nd.id_detalle,
      n.tipo_nomina,
      n.periodo,
      CONCAT(c.nombres, ' ', c.apellidos) AS colaborador,
      p.nombre AS puesto,
      d.nombre AS departamento,
      nd.salario_base,
      nd.bonificacion,
      nd.igss,
      nd.isr,
      nd.neto_pagar,
      nd.estado
    FROM nomina_detalle nd
    INNER JOIN nominas n ON nd.id_nomina = n.id_nomina
    INNER JOIN colaboradores c ON nd.id_colaborador = c.id_colaborador
    INNER JOIN contratos ct ON c.id_colaborador = ct.id_colaborador
    INNER JOIN puestos p ON ct.id_puesto = p.id_puesto
    INNER JOIN departamentos d ON p.id_departamento = d.id_departamento
    WHERE n.tipo_nomina = ?
    ORDER BY nd.id_detalle ASC
  `, [tipoNomina]);

  return rows;
};

const procesarNomina = async (data) => {
  const [[existe]] = await pool.query(`
    SELECT COUNT(*) AS total
    FROM nominas
    WHERE tipo_nomina = ?
      AND periodo = ?
  `, [data.tipo_nomina, data.periodo]);

  if (existe.total > 0) {
    return {
      procesada: false,
      message: 'Ya existe una nómina para ese periodo'
    };
  }

  await pool.query(`
    CALL sp_generar_nomina_basica(?, ?, ?, ?)
  `, [
    data.tipo_nomina,
    data.periodo,
    data.fecha_inicio,
    data.fecha_fin
  ]);

  return {
    procesada: true,
    message: 'Nómina procesada correctamente'
  };
};

module.exports = {
  obtenerResumenNomina,
  obtenerDetalleNomina,
  procesarNomina
};
