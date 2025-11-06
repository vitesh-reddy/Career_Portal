import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();
const { Pool } = pkg;

// Validate the environment variable
if (!process.env.POSTGRES_URI) {
  console.error("❌ Missing POSTGRES_URI in environment variables");
  process.exit(1);
}

// Create Pool
const pool = new Pool({
  connectionString: process.env.POSTGRES_URI,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});

// Event listeners
pool.on("connect", () => console.log("✅ PostgreSQL connected successfully"));
pool.on("error", (err) => {
  console.error("❌ Unexpected PostgreSQL error:", err);
  process.exit(-1);
});

export default pool;
