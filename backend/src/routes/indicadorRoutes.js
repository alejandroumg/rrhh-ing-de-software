const express = require('express');
const router = express.Router();

const indicadorController = require('../controllers/indicadorController');

router.get('/', indicadorController.listarIndicadores);

module.exports = router;
