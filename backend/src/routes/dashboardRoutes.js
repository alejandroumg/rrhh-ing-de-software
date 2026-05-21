const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboardController');

router.get('/resumen', dashboardController.obtenerResumen);

module.exports = router;
