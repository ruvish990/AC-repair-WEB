const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection pool
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "as%Eb370", // 🔑 your MySQL password
  database: "ac_repair"
});

// Test DB connection
db.getConnection()
  .then(conn => {
    console.log("✅ Database connected!");
    conn.release();
  })
  .catch(err => console.error("❌ DB connection error:", err.message));

// ---------------- REGISTER ----------------
app.post("/api/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const [existing] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    await db.query(
      "INSERT INTO users (name,email,password,role) VALUES (?, ?, ?, ?)",
      [name, email, password, role]
    );

    res.json({ message: "✅ User registered successfully" });
  } catch (err) {
    console.error("❌ REGISTER ERROR:", err.message);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// ---------------- LOGIN ----------------
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const user = rows[0];
    res.json({ id: user.id, name: user.name, role: user.role });
  } catch (err) {
    console.error("❌ LOGIN ERROR:", err.message);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// ---------------- GET SERVICES ----------------
app.get("/api/services", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM services");
    res.json(rows);
  } catch (err) {
    console.error("❌ GET SERVICES ERROR:", err.message);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// ---------------- ADD SERVICE (Admin) ----------------
app.post("/api/services", async (req, res) => {
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  try {
    console.log("📌 Adding service:", name, price);

    const [result] = await db.query(
      "INSERT INTO services (name, price) VALUES (?, ?)",
      [name, price]
    );

    console.log("✅ Insert result:", result);

    res.json({ id: result.insertId, name, price });
  } catch (err) {
    console.error("❌ ADD SERVICE ERROR:", err.message);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// ---------------- START SERVER ----------------
app.listen(5000, () =>
  console.log("🚀 Backend running on http://localhost:5000")
);
