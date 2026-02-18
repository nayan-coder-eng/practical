const Payment = require("../models/payment.js");
const Refund = require("../models/refund.js");

exports.createPayment = (data,session)=>{
    return Payment.create(data, { session });
};

exports.findById = (id)=>{
    return Payment.findById(id);
};

exports.updatePayment = (id, updateData, session) => {
    return Payment.findByIdAndUpdate(id, updateData, { new: true, session });
};

exports.createRefund = (data, session) => {
    return Refund.create([data], { session });
}
