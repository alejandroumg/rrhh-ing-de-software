const pool = require('../config/db');

const obtenerPrestaciones = async () => {
  const [rows] = await pool.query(`
    SELECT
      id_prestacion,
      nombre,
      descripcion,
      porcentaje,
      estado
    FROM prestaciones
    ORDER BY id_prestacion ASC
  `);

  return rows;
};

const crearPrestacion = async (data) => {
  const [result] = await pool.query(`
    INSERT INTO prestaciones
    (nombre, descripcion, porcentaje, estado)
    VALUES (?, ?, ?, 1)
  `, [
    data.nombre,
    data.descripcion,
    data.porcentaje
  ]);

  return {
    id_prestacion: result.insertId,
    message: 'Prestación creada correctamente'
  };
};

const cambiarEstadoPrestacion = async (idPrestacion, estado) => {
  await pool.query(`
    UPDATE prestaciones
    SET estado = ?
    WHERE id_prestacion = ?
  `, [estado, idPrestacion]);

  return {
    id_prestacion: idPrestacion,
    message: estado === 1
      ? 'Prestación activada correctamente'
      : 'Prestación desactivada correctamente'
  };
};

module.exports = {
  obtenerPrestaciones,
  crearPrestacion,
  cambiarEstadoPrestacion
};
