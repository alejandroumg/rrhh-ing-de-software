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

module.exports = {
  listarColaboradores,
  crearColaborador,
  darBajaColaborador
};
