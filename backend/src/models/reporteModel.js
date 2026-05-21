const pool = require('../config/db');

const obtenerReporteGeneral = async () => {
  const [[colaboradores]] = await pool.query(`
    SELECT
      COUNT(*) AS total_colaboradores,
      SUM(CASE WHEN estado = 'ACTIVO' THEN 1 ELSE 0 END) AS activos,
      SUM(CASE WHEN estado = 'INACTIVO' THEN 1 ELSE 0 END) AS inactivos
    FROM colaboradores
  `);

  const [[nomina]] = await pool.query(`
    SELECT
      IFNULL(SUM(salario_base), 0) AS salarios_brutos,
      IFNULL(SUM(igss), 0) AS igss_laboral,
      IFNULL(SUM(isr), 0) AS isr_total,
      IFNULL(SUM(neto_pagar), 0) AS neto_pagar,
      SUM(CASE WHEN estado = 'PENDIENTE' THEN 1 ELSE 0 END) AS pagos_pendientes,
      SUM(CASE WHEN estado = 'PAGADO' THEN 1 ELSE 0 END) AS pagos_realizados
    FROM nomina_detalle
  `);

  const [[prestaciones]] = await pool.query(`
    SELECT
      COUNT(*) AS total_prestaciones,
      SUM(CASE WHEN estado = 1 THEN 1 ELSE 0 END) AS prestaciones_activas
    FROM prestaciones
  `);

  return {
    colaboradores,
    nomina,
    prestaciones
  };
};

module.exports = {
  obtenerReporteGeneral
};
