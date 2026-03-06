require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const contactRoutes = require("./routes/contact");
const demoRoutes = require("./routes/demo");

const app = express();

app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// CORS
app.use(cors({
    origin: [
        "http://localhost:4200",
        "https://api.flowdesq.com",
        "https://flowdesq.com",
        "https://www.flowdesq.com"
    ],
    methods: ["GET", "POST"],
    credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: {
        error: "Too many requests. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Apply limiter to API routes
app.use("/api", limiter);

// API routes
app.use("/api", contactRoutes);
app.use("/api", demoRoutes);

// Health check
app.get("/", (req, res) => {
    res.json({
        status: "FlowDesq API running"
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: "API route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        error: "Internal server error"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`FlowDesq API running on port ${PORT}`);
});