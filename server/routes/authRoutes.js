const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Doctor = require('../models/Doctor'); // ✅ Import doctor model

// ✅ Signup route (only for patients)
router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: 'User already exists' });

    const newUser = new User({ name, email, password, role: 'patient' });
    await newUser.save();
    res.status(201).json({ msg: 'Signup successful' });
  } catch (err) {
    console.error('❌ Signup error:', err);
    res.status(500).json({ msg: 'Server error during signup' });
  }
});

// ✅ Login route (checks both user and doctor collections)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Try logging in as patient (User)
    const user = await User.findOne({ email });
    if (user && user.password === password) {
      return res.status(200).json({
        msg: 'Login successful',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role || 'patient',
        },
      });
    }

    // Try logging in as doctor
    const doctor = await Doctor.findOne({ email });
    if (doctor && doctor.password === password) {
      return res.status(200).json({
        msg: 'Login successful',
        user: {
          id: doctor._id,
          name: doctor.name,
          email: doctor.email,
          role: 'doctor',
        },
      });
    }

    // If neither match
    return res.status(401).json({ msg: 'Invalid credentials' });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ msg: 'Server error during login' });
  }
});

module.exports = router;
