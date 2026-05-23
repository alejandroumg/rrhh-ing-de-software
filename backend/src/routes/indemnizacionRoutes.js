const express = require('express');
const router = express.Router();

const indemnizacionController = require('../controllers/indemnizacionController');

router.get('/', indemnizacionController.listarIndemnizaciones);
router.post('/', indemnizacionController.generarIndemnizacion);

module.exports = router;
