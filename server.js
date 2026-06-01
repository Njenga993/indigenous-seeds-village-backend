const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Import routes
const bookingRoutes = require("./routes/booking");

const app = express();
const PORT = process.env.PORT || 5000;

// ================================
// CORS CONFIGURATION
// ================================

const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map((origin) => origin.trim())
  : ["http://localhost:5173"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (Postman, curl, mobile apps)
      if (!origin) return callback(null, true);

      if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === "development") {
        callback(null, true);
      } else {
        console.warn(`⚠️  CORS blocked request from: ${origin}`);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// Handle preflight requests
app.options("*", cors());

// ================================
// MIDDLEWARE
// ================================

// Parse JSON bodies
app.use(express.json({ limit: "10mb" }));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ================================
// HEALTH CHECK
// ================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Indigenous Seeds Village API is running",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    version: "1.0.0",
  });
});

// ================================
// ROUTES
// ================================

app.use("/api/booking", bookingRoutes);

// ================================
// 404 HANDLER
// ================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ================================
// ERROR HANDLER
// ================================

app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);

  res.status(500).json({
    success: false,
    message: "Internal server error",
    error:
      process.env.NODE_ENV === "development" ? err.message : "Something went wrong",
  });
});

// ================================
// START SERVER
// ================================

app.listen(PORT, () => {
  console.log("");
  console.log("╔══════════════════════════════════════════════╗");
  console.log("║                                              ║");
  console.log("║   Indigenous Seeds Village API Server        ║");
  console.log("║                                              ║");
  console.log(`║   Port:        ${PORT}                          ║`);
  console.log(`║   Environment: ${process.env.NODE_ENV || "development"}                       ║`);
  console.log(`║   API URL:     http://localhost:${PORT}/api      ║`);
  console.log("║                                              ║");
  console.log("╚══════════════════════════════════════════════╝");
  console.log("");
  console.log(`📋 Allowed Origins: ${allowedOrigins.join(", ")}`);
  console.log(`📧 Sending emails from: ${process.env.FROM_EMAIL}`);
  console.log(`📧 Sending emails to: ${process.env.TO_EMAIL}`);
  console.log("");
});