const pool = require('../config/db');

const obtenerAuditoria = async () => {
  const [rows] = await pool.query(`
    SELECT
      a.id_auditoria,
      c.codigo_empleado,
      CONCAT(c.nombres, ' ', c.apellidos) AS colaborador,
      a.estado_anterior,
      a.estado_nuevo,
      a.accion,
      a.fecha
    FROM auditoria_colaboradores a
    INNER JOIN colaboradores c ON a.id_colaborador = c.id_colaborador
    ORDER BY a.fecha DESC
  `);

  return rows;
};

module.exports = {
  obtenerAuditoria
};
