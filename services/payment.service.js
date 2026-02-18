const mongoose = require('mongoose');
const paymentRepo = require("../repositories/payment.repository");

exports.createPayment = async(payload)=>{
    const session = await mongoose.startSession();
    session.startTransaction();

    try{
        const [payment] = await paymentRepo.createPayment({...payload,status:"success", transactionId: "txn_" + Date.now()},session);
        await session.commitTransaction();

        session.endSession();
        return payment;
    }catch(error){
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

exports.authorize = async(id)=>{

    const session = await mongoose.startSession();
    session.startTransaction();
    try{

        const payment = await paymentRepo.findById(id);
        if(!payment) throw new Error("Payment not found");
        if(payment.status !== "created") throw new Error("Invalid state transition");

        const updated = await paymentRepo.updatePayment(id, { status: "authorized", authorizedAmount: payment.amount, transactionId : "txn_" + Date.now() }, session);
        await session.commitTransaction();
        session.endSession();
        return updated;

    }catch(error){
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

exports.capture = async(id, amount)=>{
    const session = await mongoose.startSession();
    session.startTransaction();
    try{
        const payment = await paymentRepo.findById(id);
        if(!payment) throw new Error("Payment not found");
        if(payment.status !== "authorized") throw new Error("Only authorized payments can be captured");
        if(amount > payment.authorizedAmount) throw new Error("Capture amount exceeds authorized amount");

        const updated = await paymentRepo.updatePayment(id, { status: "captured", capturedAmount: amount }, session);
        await session.commitTransaction();
        session.endSession();
        return updated;
    }catch(error){
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};


exports.getPayment = async(id)=>{
    return await paymentRepo.findById(id);
};

exports.refundPayment = async(id, amount)=>{
    const session = await mongoose.startSession();
    session.startTransaction();

    try{
        const payment = await paymentRepo.findById(id);
        if(!payment) throw new Error("Payment not found");

        if(!["captured", "partially_refunded"].includes(payment.status)) throw new Error("Only captured payments can be refunded");
        if(payment.refundedAmount + amount > payment.capturedAmount) throw new Error("Refund amount exceeds captured amount");
        
        const newRefundedAmount = payment.refundedAmount + amount;
        const newStatus = newRefundedAmount === payment.capturedAmount ? "refunded" : "partially_refunded";

        await paymentRepo.createRefund({ paymentId: id, amount, refundId: "refund_" + Date.now() }, session);

        const updated = await paymentRepo.updatePayment(id, { status: newStatus, refundedAmount: newRefundedAmount }, session);
       
        await session.commitTransaction();
        return updated;
    }catch(error){
        await session.abortTransaction();
        session.endSession();
        throw error;
    }; 
}