const usuarioModel = require('../models/usuarioModel');

const listarUsuarios = async (req, res) => {
  try {
    const usuarios = await usuarioModel.obtenerUsuarios();

    res.json({
      ok: true,
      data: usuarios
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

const crearUsuario = async (req, res) => {
  try {
    const usuario = await usuarioModel.crearUsuario(req.body);

    res.status(201).json({
      ok: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al crear usuario',
      error: error.message
    });
  }
};

module.exports = {
  listarUsuarios,
  crearUsuario
};
