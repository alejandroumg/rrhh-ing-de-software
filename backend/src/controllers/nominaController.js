const nominaModel = require('../models/nominaModel');

const resumenNomina = async (req, res) => {
  try {
    const tipoNomina = req.query.tipo || 'MENSUAL';
    const resumen = await nominaModel.obtenerResumenNomina(tipoNomina);

    res.json({
      ok: true,
      data: resumen
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener resumen de nómina',
      error: error.message
    });
  }
};

const detalleNomina = async (req, res) => {
  try {
    const tipoNomina = req.query.tipo || 'MENSUAL';
    const detalle = await nominaModel.obtenerDetalleNomina(tipoNomina);

    res.json({
      ok: true,
      data: detalle
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener detalle de nómina',
      error: error.message
    });
  }
};

const procesarNomina = async (req, res) => {
  try {
    const resultado = await nominaModel.procesarNomina(req.body);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al procesar nómina',
      error: error.message
    });
  }
};

module.exports = {
  resumenNomina,
  detalleNomina,
  procesarNomina
};
