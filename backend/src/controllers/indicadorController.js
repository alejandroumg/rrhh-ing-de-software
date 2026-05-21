const indicadorModel = require('../models/indicadorModel');

const listarIndicadores = async (req, res) => {
  try {
    const indicadores = await indicadorModel.obtenerIndicadores();

    res.json({
      ok: true,
      data: indicadores
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener indicadores',
      error: error.message
    });
  }
};

module.exports = {
  listarIndicadores
};
