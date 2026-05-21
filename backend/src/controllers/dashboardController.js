const dashboardModel = require('../models/dashboardModel');

const obtenerResumen = async (req, res) => {
  try {
    const resumen = await dashboardModel.obtenerResumen();

    res.json({
      ok: true,
      data: resumen
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener resumen del dashboard',
      error: error.message
    });
  }
};

module.exports = {
  obtenerResumen
};
