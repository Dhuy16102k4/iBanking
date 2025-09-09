const mongoose = require('mongoose')
const { Decimal128 } = mongoose.Schema.Types

const paymentSchema = new mongoose.Schema({
  payment_id: { type: Number, unique: true },
  user_id: { type: Number, ref: 'User', required: true },
  tuition_id: { type: Number, ref: 'Tuition', required: true },
  amount: { type: Decimal128, required: true }, 
  payment_date: { type: Date, default: Date.now },
  status: { type: String, default: 'pending' },
});

paymentSchema.methods.processPayment = function(amount) {
   return Decimal128.fromString(amount.toString()).toString() <= this.amount.toString()
};

paymentSchema.methods.getStatus = function() {
  return this.status;
};

module.exports = mongoose.model('Payment', paymentSchema);