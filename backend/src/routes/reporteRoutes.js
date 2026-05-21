const express = require('express');
const router = express.Router();

const reporteController = require('../controllers/reporteController');

router.get('/general', reporteController.reporteGeneral);

module.exports = router;
