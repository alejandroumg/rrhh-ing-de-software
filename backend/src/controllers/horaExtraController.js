const horaExtraModel = require('../models/horaExtraModel');

const listarHorasExtra = async (req, res) => {
  try {
    const horasExtra = await horaExtraModel.obtenerHorasExtra();

    res.json({
      ok: true,
      data: horasExtra
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener horas extra',
      error: error.message
    });
  }
};

const crearHoraExtra = async (req, res) => {
  try {
    const horaExtra = await horaExtraModel.crearHoraExtra(req.body);

    res.status(201).json({
      ok: true,
      data: horaExtra
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al registrar horas extra',
      error: error.message
    });
  }
};

module.exports = {
  listarHorasExtra,
  crearHoraExtra
};
