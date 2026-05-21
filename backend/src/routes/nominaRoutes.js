const express = require('express');
const router = express.Router();

const nominaController = require('../controllers/nominaController');

router.get('/resumen', nominaController.resumenNomina);
router.get('/detalle', nominaController.detalleNomina);
router.post('/procesar', nominaController.procesarNomina);

module.exports = router;
