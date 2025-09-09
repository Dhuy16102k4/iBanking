const mongoose = require('mongoose')
const { Decimal128 } = mongoose.Schema.Types

const userSchema = new mongoose.Schema({
  user_id: { type: Number, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  balance: { type: Decimal128, default: "0.00" },
});


userSchema.methods.login = function (username, password) {
  return this.username === username && this.password === password
};

userSchema.methods.getBalance = function () {
  return this.balance.toString()
};

module.exports = mongoose.model('User', userSchema)
