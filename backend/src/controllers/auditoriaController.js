const auditoriaModel = require('../models/auditoriaModel');

const listarAuditoria = async (req, res) => {
  try {
    const auditoria = await auditoriaModel.obtenerAuditoria();

    res.json({
      ok: true,
      data: auditoria
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener auditoría',
      error: error.message
    });
  }
};

module.exports = {
  listarAuditoria
};
