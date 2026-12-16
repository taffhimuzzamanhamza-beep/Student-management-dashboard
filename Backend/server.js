
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes.js");
const studentRoutes = require("./routes/studentRoutes.js");
const protect = require("./middleware/authMiddleware.js");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Authentication routes
app.use("/api/auth", authRoutes);

// Student routes
app.use("/api/students", studentRoutes);

// Test protected route
app.get("/api/test-protected", protect, (req, res) => {
    res.json({
        message: "Protected route accessed successfully",
        user: req.user
    });
});

// Root route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student Management System API is running"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "OK",
        message: "Server is healthy"
    });
});

// Server configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
