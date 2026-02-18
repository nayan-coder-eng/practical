const service = require('../services/payment.service');
const IdempotencyKey = require('../models/IdempotencyKey');

async function storeIdempotency(res, data, statusCode) {
    if (res.locals.idempotencyKey) {
        await IdempotencyKey.create({ key: res.locals.idempotencyKey, response: { data, statusCode } });
    }
};

exports.createPayment = async (req, res) => {
    try {
        const data = await service.createPayment(req.body);
        await storeIdempotency(res, data, 201);
        await res.status(201).json(data);
    } catch (error) {
         await res.status(400).json({ message: error.message });
    }
};

exports.authorize = async (req, res) => {
    try {
        const data = await service.authorize(req.params.id);
        await storeIdempotency(res, data, 200);
        await res.status(200).json(data);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.capture = async (req, res) => {
    try {
        const data = await service.capture(req.params.id, req.body.amount);
        await storeIdempotency(res, data, 200);
        await res.status(200).json(data);
    } catch (error) {
        await res.status(400).json({ message: error.message });
    }
};

exports.refund = async (req, res) => {
    try {
        const data = await service.refund(req.params.id, req.body.amount);
        await storeIdempotency(res, data, 200);
        await res.status(200).json(data);
    } catch (error) {
        await res.status(400).json({ message: error.message });
    }
};

exports.getPayment = async (req, res) => {
    try {
        const data = await service.getPayment(req.params.id);
        await res.status(200).json(data);
    } catch (error) {
        await res.status(400).json({ message: error.message });
    };
};