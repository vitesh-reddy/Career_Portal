import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

// Validate the environment variable
if (!process.env.POSTGRES_URI) {
  console.error("❌ Missing POSTGRES_URI in environment variables");
  process.exit(1);
}

// Determine SSL configuration based on connection string or environment
const isProduction = process.env.NODE_ENV === "production";
const isAWSRDS = process.env.POSTGRES_URI.includes("rds.amazonaws.com");
const isLocalhost = process.env.POSTGRES_URI.includes("localhost") || 
                    process.env.POSTGRES_URI.includes("127.0.0.1");

let sslConfig;
if (isLocalhost) {
  
  sslConfig = false;
} else if (isAWSRDS || isProduction) {
  // AWS RDS and production require SSL
  sslConfig = {
    rejectUnauthorized: false,
  };
} else {
  // Try SSL, but don't fail if not supported
  sslConfig = false;
}

// Create Pool
const pool = new Pool({
  connectionString: process.env.POSTGRES_URI,
  ssl: sslConfig,
});

// Event listeners
pool.on("connect", () => console.log("✅ PostgreSQL connected successfully"));
pool.on("error", (err) => {
  console.error("❌ Unexpected PostgreSQL error:", err);
  process.exit(-1);
});

export default pool;
