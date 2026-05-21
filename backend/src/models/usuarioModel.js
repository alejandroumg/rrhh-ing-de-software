const pool = require('../config/db');
const bcrypt = require('bcryptjs');

const obtenerUsuarios = async () => {
  const [rows] = await pool.query(`
    SELECT 
      id_usuario,
      nombre,
      correo,
      rol,
      estado,
      created_at
    FROM usuarios
    ORDER BY id_usuario DESC
  `);

  return rows;
};

const crearUsuario = async (data) => {
  const passwordHash = await bcrypt.hash(data.password, 10);

  const [result] = await pool.query(`
    INSERT INTO usuarios
    (nombre, correo, password_hash, rol, estado)
    VALUES (?, ?, ?, ?, 1)
  `, [
    data.nombre,
    data.correo,
    passwordHash,
    data.rol
  ]);

  return {
    id_usuario: result.insertId,
    message: 'Usuario creado correctamente'
  };
};

module.exports = {
  obtenerUsuarios,
  crearUsuario
};
