const controller = require('../controllers/categoria.controller');
const express = require('express');
const router = express.Router();

router.post('/api/categoria', controller.crearCategoria);
router.get('/api/categoria', controller.obtenerCategorias);

module.exports = router;