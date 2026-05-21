const pool = require('../config/db');

const obtenerResumen = async () => {
  const [spColaboradores] = await pool.query(`
    CALL sp_resumen_colaboradores()
  `);

  const resumenColaboradores = spColaboradores[0][0];

  const [[nomina]] = await pool.query(`
    SELECT IFNULL(SUM(neto_pagar), 0) AS nomina_mensual
    FROM nomina_detalle
  `);

  const [[pendientesPago]] = await pool.query(`
    SELECT COUNT(*) AS pagos_pendientes
    FROM nomina_detalle
    WHERE estado = 'PENDIENTE'
  `);

  return {
    total_colaboradores: resumenColaboradores.total_colaboradores,
    colaboradores_activos: resumenColaboradores.activos,
    bajas_mes: resumenColaboradores.inactivos,
    nomina_mensual: nomina.nomina_mensual,
    pagos_pendientes: pendientesPago.pagos_pendientes,
    productividad: 87
  };
};

module.exports = {
  obtenerResumen
};
