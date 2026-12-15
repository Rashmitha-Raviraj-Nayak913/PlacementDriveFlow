const User = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

// POST /api/officers/register
const registerOfficer = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;

    if (!name?.trim() || !email?.trim() || !password || !department?.trim()) {
      return res
        .status(400)
        .json({ message: "Please provide all required placement officer details." });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must contain at least 6 characters." });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return res.status(400).json({ message: "Please enter a valid email address." });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const officer = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "PlacementOfficer",
      department: department.trim(),
    });

    const token = generateToken(officer._id);

    return res.status(201).json({
      message: "Placement officer registration successful.",
      token,
      user: {
        id: officer._id,
        name: officer.name,
        email: officer.email,
        role: officer.role,
        department: officer.department,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already exists." });
    }
    return res
      .status(500)
      .json({ message: "Officer registration failed.", error: error.message });
  }
};

// POST /api/officers/login
const loginOfficer = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({ message: "Please enter email and password." });
    }

    const officer = await User.findOne({ email: email.trim().toLowerCase() });
    if (!officer || officer.role !== "PlacementOfficer") {
      return res
        .status(401)
        .json({ message: "Invalid placement officer email or password." });
    }

    const isPasswordCorrect = await bcrypt.compare(password, officer.password);
    if (!isPasswordCorrect) {
      return res
        .status(401)
        .json({ message: "Invalid placement officer email or password." });
    }

    const token = generateToken(officer._id);

    return res.status(200).json({
      message: "Placement officer login successful.",
      token,
      user: {
        id: officer._id,
        name: officer.name,
        email: officer.email,
        role: officer.role,
        department: officer.department,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Officer login failed.", error: error.message });
  }
};

module.exports = { registerOfficer, loginOfficer };