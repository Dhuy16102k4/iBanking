const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  otp_id: { type: Number, unique: true },
  payment_id: { type: Number, ref: 'Payment', required: true },
  code: { type: String, required: true },
  expiration_time: { type: Date, required: true },
  status: { type: String, default: 'unused' }, // unused | used | expired
});

otpSchema.statics.generateOTP = function () {
  return Math.floor(100000 + Math.random() * 900000).toString(); 
};

otpSchema.methods.verifyOTP = function (code) {
  const now = new Date();
  if (this.code === code && this.status === 'unused' && now < this.expiration_time) {
    this.status = 'used';
    this.save();
    return true;
  }
  return false;
};

module.exports = mongoose.model('OTP', otpSchema);
