const express = require('express');
const router = express.Router();

const auditoriaController = require('../controllers/auditoriaController');

router.get('/', auditoriaController.listarAuditoria);

module.exports = router;
