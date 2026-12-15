
const User = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT token
const generateToken = (id) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured.");
    }

    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

// Format student details for frontend
const formatStudent = (student) => {
    return {
        id: student._id,
        name: student.name,
        email: student.email,
        role: student.role,
        registerNumber: student.registerNumber,
        department: student.department,
        graduationYear: student.graduationYear,
        cgpa: student.cgpa,
        backlogs: student.backlogs
    };
};

// Student Registration
const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            registerNumber,
            department,
            graduationYear,
            cgpa,
            backlogs
        } = req.body;

        // Validate required fields
        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !registerNumber?.trim() ||
            !department?.trim() ||
            graduationYear === undefined ||
            cgpa === undefined ||
            backlogs === undefined
        ) {
            return res.status(400).json({
                message: "Please provide all required student details."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedRegisterNumber = registerNumber.trim();

        // Validate email
        if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Please enter a valid email address."
            });
        }

        // Validate password
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters."
            });
        }

        // Validate graduation year
        const year = Number(graduationYear);

        if (!Number.isInteger(year) || year < 2000) {
            return res.status(400).json({
                message: "Please enter a valid graduation year."
            });
        }

        // Validate CGPA
        const studentCGPA = Number(cgpa);

        if (
            !Number.isFinite(studentCGPA) ||
            studentCGPA < 0 ||
            studentCGPA > 10
        ) {
            return res.status(400).json({
                message: "CGPA must be between 0 and 10."
            });
        }

        // Validate backlogs
        const studentBacklogs = Number(backlogs);

        if (
            !Number.isInteger(studentBacklogs) ||
            studentBacklogs < 0
        ) {
            return res.status(400).json({
                message: "Backlogs must be a non-negative whole number."
            });
        }

        // Check duplicate email or register number
        const existingUser = await User.findOne({
            $or: [
                { email: normalizedEmail },
                { registerNumber: normalizedRegisterNumber }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email or registration number already exists."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create student
        const student = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "Student",
            registerNumber: normalizedRegisterNumber,
            department: department.trim(),
            graduationYear: year,
            cgpa: studentCGPA,
            backlogs: studentBacklogs
        });

        // Generate token
        const token = generateToken(student._id);

        return res.status(201).json({
            success: true,
            message: "Student registration successful.",
            token,
            user: formatStudent(student)
        });

    } catch (error) {
        console.error("Student Registration Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or registration number already exists."
            });
        }

        return res.status(500).json({
            message: "Registration failed.",
            error: error.message
        });
    }
};

// Student Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email?.trim() || !password) {
            return res.status(400).json({
                message: "Please enter email and password."
            });
        }

        // Find student
        const student = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Verify password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            student.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Ensure student role
        if (student.role !== "Student") {
            return res.status(403).json({
                message: "This login is only for student accounts."
            });
        }

        // Generate token
        const token = generateToken(student._id);

        return res.status(200).json({
            success: true,
            message: "Student login successful.",
            token,
            user: formatStudent(student)
        });

    } catch (error) {
        console.error("Student Login Error:", error);

        return res.status(500).json({
            message: "Login failed.",
            error: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
