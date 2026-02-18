const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController.js');
const Idempotency = require("../middleware/Idempotency.middleware.js");

router.post('/payment', Idempotency, paymentController.createPayment);
router.post('/payment/:id/authorize', paymentController.authorize);
router.post('/payment/:id/capture', Idempotency, paymentController.capture);
router.post('/payment/:id/refund', Idempotency, paymentController.refund);
router.get('/payment/:id', paymentController.getPayment);

module.exports = router;