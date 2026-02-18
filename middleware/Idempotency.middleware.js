const IdempotencyKey = require('../models/IdempotencyKey');

module.exports = async function (req, res, next) {
    const key = req.header('Idempotency-Key');

    if (!key) return next();
    const existingKey = await IdempotencyKey.findOne({ key });
    if (existingKey) {
        return res.status(200).json(existingKey.response);
    }
    res.locals.idempotencyKey = key;
    next();
};
