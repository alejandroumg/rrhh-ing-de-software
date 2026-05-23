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

const obtenerUsuario = async (req, res) => {
  try {
    const usuario = await usuarioModel.obtenerUsuarioPorId(req.params.id);

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      ok: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener usuario',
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

const actualizarUsuario = async (req, res) => {
  try {
    const usuario = await usuarioModel.actualizarUsuario(req.params.id, req.body);

    res.json({
      ok: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

const cambiarEstadoUsuario = async (req, res) => {
  try {
    const { estado } = req.body;

    const usuario = await usuarioModel.cambiarEstadoUsuario(req.params.id, estado);

    res.json({
      ok: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al cambiar estado de usuario',
      error: error.message
    });
  }
};

const eliminarUsuario = async (req, res) => {
  try {
    const usuario = await usuarioModel.eliminarUsuario(req.params.id);

    res.json({
      ok: true,
      data: usuario
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al eliminar usuario',
      error: error.message
    });
  }
};

module.exports = {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  cambiarEstadoUsuario,
  eliminarUsuario
};
