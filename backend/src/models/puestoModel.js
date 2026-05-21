const pool = require('../config/db');

const obtenerPuestos = async () => {
  const [rows] = await pool.query(`
    SELECT
      p.id_puesto,
      p.nombre AS puesto,
      p.salario_base,
      d.nombre AS departamento
    FROM puestos p
    INNER JOIN departamentos d ON p.id_departamento = d.id_departamento
    WHERE p.estado = 1
    ORDER BY d.nombre, p.nombre
  `);

  return rows;
};

module.exports = {
  obtenerPuestos
};
