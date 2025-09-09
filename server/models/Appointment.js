const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // ✅ Change to 'User' because your doctors are also stored in the User model
    required: true,
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date, // ✅ Better to use Date type for comparison/sorting
    required: true,
  },
  reason: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);
