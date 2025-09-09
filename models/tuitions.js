const mongoose = require('mongoose')
const { Decimal128 } = mongoose.Schema.Types

const tuitionSchema = new mongoose.Schema({
  tuition_id: { type: Number, unique: true },
  student_id: { type: String, ref: 'Student', required: true },
  amount_due: { type: Decimal128, required: true },
  status: { type: String, default: 'unpaid' }, //paid
});


tuitionSchema.statics.calculateAmountDue = async function (student_id) {
  const tuition = await this.findOne({ student_id, status: 'unpaid' })
  return tuition ? tuition.amount_due.toString() : "0.00"
};

tuitionSchema.methods.updateStatus = function (status) {
  this.status = status
  return this.save()
};

module.exports = mongoose.model('Tuition', tuitionSchema)
