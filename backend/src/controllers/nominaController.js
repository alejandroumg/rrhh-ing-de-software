const nominaModel = require('../models/nominaModel');

const periodosNomina = async (req, res) => {
  try {
    const tipoNomina = req.query.tipo || 'MENSUAL';
    const periodos = await nominaModel.obtenerPeriodosNomina(tipoNomina);

    res.json({
      ok: true,
      data: periodos
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener períodos de nómina',
      error: error.message
    });
  }
};

const resumenNomina = async (req, res) => {
  try {
    const tipoNomina = req.query.tipo || 'MENSUAL';
    const periodo = req.query.periodo || '';

    const resumen = await nominaModel.obtenerResumenNomina(tipoNomina, periodo);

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
    const periodo = req.query.periodo || '';

    const detalle = await nominaModel.obtenerDetalleNomina(tipoNomina, periodo);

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

const pagarNomina = async (req, res) => {
  try {
    const resultado = await nominaModel.pagarNomina(req.body);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al pagar nómina',
      error: error.message
    });
  }
};

module.exports = {
  periodosNomina,
  resumenNomina,
  detalleNomina,
  procesarNomina,
  pagarNomina
};
