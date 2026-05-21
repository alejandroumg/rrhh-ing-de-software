const prestacionModel = require('../models/prestacionModel');

const listarPrestaciones = async (req, res) => {
  try {
    const prestaciones = await prestacionModel.obtenerPrestaciones();

    res.json({
      ok: true,
      data: prestaciones
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener prestaciones',
      error: error.message
    });
  }
};

const crearPrestacion = async (req, res) => {
  try {
    const prestacion = await prestacionModel.crearPrestacion(req.body);

    res.status(201).json({
      ok: true,
      data: prestacion
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al crear prestación',
      error: error.message
    });
  }
};

const cambiarEstadoPrestacion = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const resultado = await prestacionModel.cambiarEstadoPrestacion(id, estado);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al cambiar estado de prestación',
      error: error.message
    });
  }
};

module.exports = {
  listarPrestaciones,
  crearPrestacion,
  cambiarEstadoPrestacion
};
