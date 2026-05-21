const puestoModel = require('../models/puestoModel');

const listarPuestos = async (req, res) => {
  try {
    const puestos = await puestoModel.obtenerPuestos();

    res.json({
      ok: true,
      data: puestos
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener puestos',
      error: error.message
    });
  }
};

module.exports = {
  listarPuestos
};
