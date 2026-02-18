const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        orderId:{type:String, },
        userId:{type:String, },
        amount:{type:Number,required:true},
        currency:{type:String, required:true},
        status:{type:String,
             enum:['created','authorized','captured','partially_refunded', 'success', 'failed', 'refunded'], default:'created'},
        authorizedAmount:{type:Number, default:0},
        capturedAmount:{type:Number, default:0},
        refundedAmount:{type:Number, default:0},
        transactionId:{type:String, unique:true, required:true},
        refundId:{type:String, unique:true}
            },
    { timestamps: true }
);
    
    
    
module.exports = mongoose.model('Payment', paymentSchema);
    