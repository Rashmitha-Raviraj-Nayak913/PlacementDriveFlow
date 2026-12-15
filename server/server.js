
const path = require("path");

// Load environment variables from server/.env
require("dotenv").config({
    path: path.join(__dirname, ".env")
});

// Import packages
const express = require("express");
const cors = require("cors");

// Import database connection
const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const driveRoutes = require("./routes/driveRoutes");
const officerRoutes = require("./routes/officerRoutes");

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to DriveFlow API!"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

app.use("/api/officers", officerRoutes);
// Placement drive routes
app.use("/api/drives", driveRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        console.log(
            "JWT Secret Loaded:",
            Boolean(process.env.JWT_SECRET)
        );

        app.listen(PORT, () => {
            console.log(`DriveFlow server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
