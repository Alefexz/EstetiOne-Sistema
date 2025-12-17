const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

// Quando alguém acessar /api/pagamento/criar, chama o controlador
router.post('/criar', paymentController.createPreference);

module.exports = router;
