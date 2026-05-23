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

const obtenerUsuarioPorId = async (idUsuario) => {
  const [rows] = await pool.query(`
    SELECT 
      id_usuario,
      nombre,
      correo,
      rol,
      estado
    FROM usuarios
    WHERE id_usuario = ?
    LIMIT 1
  `, [idUsuario]);

  return rows[0];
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

const actualizarUsuario = async (idUsuario, data) => {
  if (data.password && data.password.trim() !== '') {
    const passwordHash = await bcrypt.hash(data.password, 10);

    await pool.query(`
      UPDATE usuarios
      SET nombre = ?, correo = ?, password_hash = ?, rol = ?
      WHERE id_usuario = ?
    `, [
      data.nombre,
      data.correo,
      passwordHash,
      data.rol,
      idUsuario
    ]);
  } else {
    await pool.query(`
      UPDATE usuarios
      SET nombre = ?, correo = ?, rol = ?
      WHERE id_usuario = ?
    `, [
      data.nombre,
      data.correo,
      data.rol,
      idUsuario
    ]);
  }

  return {
    id_usuario: idUsuario,
    message: 'Usuario actualizado correctamente'
  };
};

const cambiarEstadoUsuario = async (idUsuario, estado) => {
  await pool.query(`
    UPDATE usuarios
    SET estado = ?
    WHERE id_usuario = ?
  `, [estado, idUsuario]);

  return {
    id_usuario: idUsuario,
    message: estado === 1
      ? 'Usuario activado correctamente'
      : 'Usuario desactivado correctamente'
  };
};

const eliminarUsuario = async (idUsuario) => {
  await pool.query(`
    UPDATE usuarios
    SET estado = 0
    WHERE id_usuario = ?
  `, [idUsuario]);

  return {
    id_usuario: idUsuario,
    message: 'Usuario eliminado lógicamente'
  };
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  cambiarEstadoUsuario,
  eliminarUsuario
};
