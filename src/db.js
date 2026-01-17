import dotenv from "dotenv";
dotenv.config(); // ✅ load env HERE (critical)

import pkg from "pg";
const { Pool } = pkg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing. Check your .env file");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pool;
