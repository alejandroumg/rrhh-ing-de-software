const indemnizacionModel = require('../models/indemnizacionModel');

const listarIndemnizaciones = async (req, res) => {
  try {
    const indemnizaciones = await indemnizacionModel.obtenerIndemnizaciones();

    res.json({
      ok: true,
      data: indemnizaciones
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener indemnizaciones',
      error: error.message
    });
  }
};

const generarIndemnizacion = async (req, res) => {
  try {
    const resultado = await indemnizacionModel.generarIndemnizacion(req.body);

    res.status(201).json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al generar indemnización',
      error: error.message
    });
  }
};

module.exports = {
  listarIndemnizaciones,
  generarIndemnizacion
};
