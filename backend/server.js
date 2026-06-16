const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ================= HEALTH CHECK ================= */
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "PostgreSQL Connected ✅",
      time: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= SIGNUP ================= */
app.post("/signup", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email & Password required ❌" });
    }

    const userCheck = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userCheck.rows.length > 0) {
      return res.status(400).json({ error: "User already exists ❌" });
    }

    const newUser = await pool.query(
      "INSERT INTO users (fullname, email, password) VALUES ($1, $2, $3) RETURNING *",
      [fullname || "", email, password]
    );

    res.json({
      message: "Signup successful ✅",
      user: newUser.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= LOGIN ================= */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await pool.query(
      "SELECT * FROM users WHERE email = $1 AND password = $2",
      [email, password]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ error: "Invalid email or password ❌" });
    }

    res.json({
      message: "Login successful ✅",
      user: user.rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= USERS ================= */
app.get("/users", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM users");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= COURSES (IMPORTANT FIX ⭐) ================= */
app.get("/courses", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM courses");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= DASHBOARD ================= */
app.get("/dashboard", async (req, res) => {
  try {
    const users = await pool.query("SELECT COUNT(*) FROM users");
    const courses = await pool.query("SELECT COUNT(*) FROM courses");

    res.json({
      users: Number(users.rows[0].count),
      courses: Number(courses.rows[0].count),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});