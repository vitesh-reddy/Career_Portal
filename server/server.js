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
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));
app.set('trust proxy', 1);


const SANITIZATION_WHITELIST = [
  "/api/admin/blogs/create",
  "/api/admin/blogs/update",
  "/api/health",
];

const isWhitelisted = (req) => {
  return SANITIZATION_WHITELIST.some((path) => req.originalUrl.startsWith(path));
};

const deepSanitize = (obj) => {
  if (typeof obj !== "object" || obj === null) return;

  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;

    const value = obj[key];

    if (typeof value === "string") {
      const sanitized = xss(value, {
        whiteList: {},
        stripIgnoreTag: true,
        stripIgnoreTagBody: ["script", "iframe", "object"],
      }).trim();

      if (sanitized !== value) {
        console.log(
          chalk.yellow(`[SANITIZE] Modified suspicious value in key "${key}"`)
        );
      }

      obj[key] = sanitized;
    }

    else if (typeof value === "object") {
      deepSanitize(value);
    }
  }
};

const logSanitizationEvent = (type, req, duration) => {
  console.log(
    chalk.cyanBright(
      `[${new Date().toLocaleTimeString()}] Sanitized ${type.toUpperCase()} for ${
        req.method
      } ${req.originalUrl} | Took: ${duration}ms`
    )
  );
};


const sanitizeBody = (req, res, next) => {
  const start = Date.now();

  if (isWhitelisted(req)) {
    console.log(chalk.gray(`[SKIP] Body sanitization skipped for ${req.originalUrl}`));
    return next();
  }

  if (req.body && Object.keys(req.body).length > 0) {
    deepSanitize(req.body);
    const duration = Date.now() - start;
    logSanitizationEvent("body", req, duration);
  } else {
    console.log(chalk.gray(`[INFO] Empty body — nothing to sanitize.`));
  }

  next();
};

const sanitizeQuery = (req, res, next) => {
  const start = Date.now();

  if (isWhitelisted(req)) {
    console.log(chalk.gray(`[SKIP] Query sanitization skipped for ${req.originalUrl}`));
    return next();
  }

  if (req.query && Object.keys(req.query).length > 0) {
    deepSanitize(req.query);
    const duration = Date.now() - start;
    logSanitizationEvent("query", req, duration);
  } else {
    console.log(chalk.gray(`[INFO] No query parameters — nothing to sanitize.`));
  }

  next();
};

const sanitizeParams = (req, res, next) => {
  const start = Date.now();

  if (isWhitelisted(req)) {
    console.log(chalk.gray(`[SKIP] Params sanitization skipped for ${req.originalUrl}`));
    return next();
  }

  if (req.params && Object.keys(req.params).length > 0) {
    deepSanitize(req.params);
    const duration = Date.now() - start;
    logSanitizationEvent("params", req, duration);
  } else {
    console.log(chalk.gray(`[INFO] No route params — nothing to sanitize.`));
  }

  next();
};

export const registerSanitizers = (app) => {
  console.log(chalk.green.bold(`\nInput Sanitization Layer Initialized\n`));
  app.use(sanitizeBody);
  app.use(sanitizeQuery);
  app.use(sanitizeParams);
  console.log(chalk.greenBright(` Sanitization middlewares successfully registered.\n`));
};


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    status: "error",
    message: "Too many requests from this IP. Please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    const requestId = crypto.randomBytes(4).toString("hex");
    console.warn(`[RATE_LIMIT] IP: ${req.ip}, ID: ${requestId}`);
    return res.status(429).json({
      status: "error",
      code: 429,
      requestId,
      message: "Too many requests. Please slow down.",
    });
  },
});

app.use(limiter);

// Cookie parser
app.use(cookieParser());

// CORS setup
app.use(cors({
  origin: CLIENT_URL,
  credentials: true,
}));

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
