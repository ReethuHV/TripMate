
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const tripRoutes = require("./routes/tripRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/expenses", expenseRoutes);

// Protected Profile Route
app.get("/api/profile", protect, (req, res) => {
    res.status(200).json({
        message: "Access granted! JWT authentication successful.",
        userId: req.user
    });
});

// Home Route
app.get("/", (req, res) => {
    res.send("TripMate Backend is Running Successfully!");
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, async () => {
    console.log(`TripMate server running on port ${PORT}`);
    await connectDB();
});
