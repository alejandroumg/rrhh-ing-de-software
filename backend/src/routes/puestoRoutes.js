const express = require('express');
const router = express.Router();

const puestoController = require('../controllers/puestoController');

router.get('/', puestoController.listarPuestos);

module.exports = router;
