require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const { getPool } = require("./db");

(async () => {
  const pool = getPool();
  try {
    const schema = fs.readFileSync(path.join(__dirname, "..", "sql", "schema.sql"), "utf8");
    await pool.query(schema);
    console.log("Database schema created successfully.");
  } finally {
    await pool.end();
  }
})().catch(err => { console.error("Database setup failed:", err.message); process.exit(1); });
