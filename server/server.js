
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const helmet = require("helmet");
const morgan = require("morgan");
const { rateLimit } = require("express-rate-limit");

const connectDB = require("./config/db");
const serverRoutes = require("./routes/serverRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use(morgan("dev"));

// Rate limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
});

app.use("/api", limiter);

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CloudSync API is running!",
        database: "connected"
    });
});

// Server management routes
app.use("/api/servers", serverRoutes);

// Root route
app.get("/", (req, res) => {
    res.send("Welcome to CloudSync API");
});

// Start application
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`CloudSync server running on port ${PORT}`);
    });
};

startServer();
