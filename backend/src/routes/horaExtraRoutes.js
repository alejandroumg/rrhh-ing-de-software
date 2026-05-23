const express = require('express');
const router = express.Router();

const horaExtraController = require('../controllers/horaExtraController');

router.get('/', horaExtraController.listarHorasExtra);
router.post('/', horaExtraController.crearHoraExtra);

module.exports = router;
