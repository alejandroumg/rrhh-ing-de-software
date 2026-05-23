const express = require('express');
const router = express.Router();

const nominaController = require('../controllers/nominaController');

router.get('/periodos', nominaController.periodosNomina);
router.get('/resumen', nominaController.resumenNomina);
router.get('/detalle', nominaController.detalleNomina);
router.post('/procesar', nominaController.procesarNomina);
router.patch('/pagar', nominaController.pagarNomina);

module.exports = router;
