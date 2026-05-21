const pool = require('../config/db');

const buscarUsuarioPorCorreo = async (correo) => {
  const [rows] = await pool.query(`
    SELECT
      id_usuario,
      nombre,
      correo,
      password_hash,
      rol,
      estado
    FROM usuarios
    WHERE correo = ?
    LIMIT 1
  `, [correo]);

  return rows[0];
};

module.exports = {
  buscarUsuarioPorCorreo
};
