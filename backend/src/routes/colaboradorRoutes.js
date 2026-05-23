const express = require('express');
const router = express.Router();

const colaboradorController = require('../controllers/colaboradorController');

router.get('/', colaboradorController.listarColaboradores);
router.get('/:id', colaboradorController.obtenerColaborador);
router.post('/', colaboradorController.crearColaborador);
router.put('/:id', colaboradorController.actualizarColaborador);
router.patch('/:id/baja', colaboradorController.darBajaColaborador);
router.patch('/:id/activar', colaboradorController.activarColaborador);

module.exports = router;
