const reporteModel = require('../models/reporteModel');

const reporteGeneral = async (req, res) => {
  try {
    const reporte = await reporteModel.obtenerReporteGeneral();

    res.json({
      ok: true,
      data: reporte
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener reporte general',
      error: error.message
    });
  }
};

module.exports = {
  reporteGeneral
};
