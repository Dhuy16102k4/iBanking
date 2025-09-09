const mongoose = require('mongoose')


const studentSchema = new mongoose.Schema({
  student_id: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
})


studentSchema.methods.getTuitionDue = async function () {
  const Tuition = mongoose.model('Tuition')
  const tuition = await Tuition.findOne({ student_id: this.student_id, status: 'unpaid' })
  return tuition ? tuition.amount_due.toString() : "0.00"
}

module.exports = mongoose.model('Student', studentSchema)
