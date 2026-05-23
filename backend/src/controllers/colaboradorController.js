const colaboradorModel = require('../models/colaboradorModel');

const listarColaboradores = async (req, res) => {
  try {
    const colaboradores = await colaboradorModel.obtenerColaboradores();

    res.json({
      ok: true,
      data: colaboradores
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener colaboradores',
      error: error.message
    });
  }
};

const obtenerColaborador = async (req, res) => {
  try {
    const colaborador = await colaboradorModel.obtenerColaboradorPorId(req.params.id);

    if (!colaborador) {
      return res.status(404).json({
        ok: false,
        message: 'Colaborador no encontrado'
      });
    }

    res.json({
      ok: true,
      data: colaborador
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al obtener colaborador',
      error: error.message
    });
  }
};

const crearColaborador = async (req, res) => {
  try {
    const nuevoColaborador = await colaboradorModel.crearColaborador(req.body);

    res.status(201).json({
      ok: true,
      data: nuevoColaborador
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al crear colaborador',
      error: error.message
    });
  }
};

const actualizarColaborador = async (req, res) => {
  try {
    const resultado = await colaboradorModel.actualizarColaborador(req.params.id, req.body);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al actualizar colaborador',
      error: error.message
    });
  }
};

const darBajaColaborador = async (req, res) => {
  try {
    const { id } = req.params;
    const { motivo } = req.body;

    const resultado = await colaboradorModel.darBajaColaborador(id, motivo);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al dar de baja colaborador',
      error: error.message
    });
  }
};

const activarColaborador = async (req, res) => {
  try {
    const resultado = await colaboradorModel.activarColaborador(req.params.id);

    res.json({
      ok: true,
      data: resultado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      message: 'Error al activar colaborador',
      error: error.message
    });
  }
};

module.exports = {
  listarColaboradores,
  obtenerColaborador,
  crearColaborador,
  actualizarColaborador,
  darBajaColaborador,
  activarColaborador
};
