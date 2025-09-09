// server/controllers/adminController.js
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// ➕ Add a new doctor
exports.addDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, availableTime } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "Doctor already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newDoctor = new User({
      name,
      email,
      password: hashedPassword,
      role: "doctor",
      specialization,
      availableTime,
    });

    await newDoctor.save();
    res.status(201).json({ msg: "Doctor added successfully" });
  } catch (err) {
    console.error("❌ Add Doctor Error:", err);
    res.status(500).json({ msg: "Server error while adding doctor" });
  }
};
