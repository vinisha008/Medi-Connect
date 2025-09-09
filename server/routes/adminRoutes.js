const express = require('express'); 
const router = express.Router();
const Doctor = require('../models/Doctor');

// ✅ Add Doctor
router.post('/add-doctor', async (req, res) => {
  const { name, email, specialization, experience, availableTime, password } = req.body;

  try {
    const existing = await Doctor.findOne({ email });
    if (existing) return res.status(400).json({ msg: 'Doctor already exists with this email' });

    const newDoctor = new Doctor({
      name,
      email,
      specialization,
      experience,
      availableTime,
      password
    });

    await newDoctor.save();
    res.status(201).json({ msg: 'Doctor added successfully' });
  } catch (err) {
    console.error('❌ Error adding doctor:', err);
    res.status(500).json({ msg: 'Server error while adding doctor' });
  }
});

// ✅ View All Doctors
router.get('/view-doctors', async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    console.error('❌ Error fetching doctors:', err);
    res.status(500).json({ msg: 'Server error while fetching doctors' });
  }
});

// ✅ Delete Doctor
router.delete('/delete-doctor/:id', async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Doctor deleted successfully' });
  } catch (err) {
    console.error('❌ Error deleting doctor:', err);
    res.status(500).json({ msg: 'Server error while deleting doctor' });
  }
});

// ✅ Get Single Doctor by ID
router.get('/view-doctor/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ msg: 'Doctor not found' });
    res.json(doctor);
  } catch (err) {
    console.error('❌ Error fetching doctor:', err);
    res.status(500).json({ msg: 'Server error while fetching doctor' });
  }
});

module.exports = router;
