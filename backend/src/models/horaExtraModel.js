const pool = require('../config/db');

const obtenerHorasExtra = async () => {
  const [rows] = await pool.query(`
    SELECT
      he.id_hora_extra,
      he.id_colaborador,
      c.codigo_empleado,
      CONCAT(c.nombres, ' ', c.apellidos) AS colaborador,
      c.estado,
      he.periodo,
      he.horas,
      he.valor_hora,
      he.monto_total,
      he.descripcion,
      he.created_at
    FROM horas_extra he
    INNER JOIN colaboradores c ON he.id_colaborador = c.id_colaborador
    ORDER BY he.created_at DESC
  `);

  return rows;
};

const crearHoraExtra = async (data) => {
  const montoTotal = Number(data.horas) * Number(data.valor_hora);

  const [result] = await pool.query(`
    INSERT INTO horas_extra
    (id_colaborador, periodo, horas, valor_hora, monto_total, descripcion)
    VALUES (?, ?, ?, ?, ?, ?)
  `, [
    data.id_colaborador,
    data.periodo,
    data.horas,
    data.valor_hora,
    montoTotal,
    data.descripcion || 'Horas extra registradas manualmente'
  ]);

  return {
    id_hora_extra: result.insertId,
    monto_total: montoTotal,
    message: 'Horas extra registradas correctamente'
  };
};

module.exports = {
  obtenerHorasExtra,
  crearHoraExtra
};
