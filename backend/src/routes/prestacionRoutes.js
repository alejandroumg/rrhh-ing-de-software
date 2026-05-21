const express = require('express');
const router = express.Router();

const prestacionController = require('../controllers/prestacionController');

router.get('/', prestacionController.listarPrestaciones);
router.post('/', prestacionController.crearPrestacion);
router.patch('/:id/estado', prestacionController.cambiarEstadoPrestacion);

module.exports = router;
