const mongoose = require('mongoose')

const tokenSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, // 🔹 mỗi user chỉ có 1 token
  refreshToken: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: '7d' } 
})

module.exports = mongoose.model('Token', tokenSchema)
