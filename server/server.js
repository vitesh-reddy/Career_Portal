import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import xss from "xss";
import cookieParser from "cookie-parser";
import pool from "./config/postgres.js";
import { seedJobs } from './seed/seedJobs.js';
import { seedApplications } from './seed/seedApplications.js';

dotenv.config();
pool.query("SELECT NOW()", async (err, res) => {
  if (err) {
    console.error("❌ PostgreSQL connection failed:", err);
    process.exit(1);
  }
  console.log("✅ PostgreSQL connected at:", res.rows[0].now);
  if (process.env.NODE_ENV === 'development') {
      await seedJobs();
      await seedApplications();
    }  
});

// Route Imports
import adminRoutes from "./routes/adminRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5175";

// Body parser
app.use(express.json({ limit: '1mb' }));

// Security middlewares
app.use(helmet());
app.set('trust proxy', 1);

// XSS Sanitizer
app.use((req, res, next) => {
  const sanitize = obj => {
    if (typeof obj !== 'object' || obj === null) return;
    for (const key in obj) {
      if (typeof obj[key] === 'string') obj[key] = xss(obj[key]);
      else if (typeof obj[key] === 'object') sanitize(obj[key]);
    }
  };
  sanitize(req.body);
  sanitize(req.query);
  sanitize(req.params);
  next();
});

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: "Too many requests, please try again later.",
}));

// Cookie parser
app.use(cookieParser());

// CORS setup
// app.use(cors({
//   origin: CLIENT_URL,
//   credentials: true,
// }));

app.use(cors());

// Logging
app.use(morgan("tiny"));

// API Routes
app.use("/api/admin", adminRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Health check endpoint
app.get("/health", (req, res) => res.json({ status: "OK", timestamp: new Date().toISOString() }));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

app.listen(PORT, () =>
  console.log(` Career Portal Server running at http://localhost:${PORT}`)
);
