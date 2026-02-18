const mongoose = require('mongoose');

const refundSchema = new mongoose.Schema({
    paymentId : { type: mongoose.Schema.Types.ObjectId, ref: 'Payment', required: true },
    amount: { type: Number, required: true },
    refundId: { type: String, unique: true, required: true },
},{timestamps:true});

module.exports = mongoose.model('Refund', refundSchema);