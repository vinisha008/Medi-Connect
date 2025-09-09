const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const User = require('../models/User'); // or 'Patient'

/**
 * @route   POST /api/appointments/book
 * @desc    Book a new appointment
 */
router.post('/book', async (req, res) => {
  const { doctorId, patientId, date, reason } = req.body;

  try {
    const newAppointment = new Appointment({ doctorId, patientId, date, reason });
    await newAppointment.save();
    res.status(201).json({ msg: 'Appointment booked successfully' });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ msg: 'Server error while booking appointment' });
  }
});

/**
 * @route   GET /api/appointments/doctor/:doctorId
 * @desc    Get appointments for a specific doctor
 */
router.get('/doctor/:doctorId', async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.params.doctorId })
      .populate('patientId', 'name email');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ msg: 'Error fetching appointments' });
  }
});

/**
 * @route   DELETE /api/appointments/:id
 * @desc    Delete (mark as done) an appointment by ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }
    res.json({ msg: 'Appointment marked as done and deleted' });
  } catch (err) {
    console.error('❌ Error deleting appointment:', err);
    res.status(500).json({ msg: 'Server error while deleting appointment' });
  }
});

module.exports = router;
