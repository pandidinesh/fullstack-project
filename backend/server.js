const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "Dinesh@123",
  database: "fullstackdb",
});

db.connect((err) => {
  if (err) {
    console.log("Database Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

// Home Route
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// Users Route
app.get("/users", (req, res) => {
  db.query("SELECT id, fullname, email FROM users", (err, result) => {
    if (err) {
      return res.json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
});

// Signup
app.post("/signup", async (req, res) => {
  const { fullname, email, password } = req.body;

  if (!fullname || !email || !password) {
    return res.json({
      success: false,
      message: "All fields required",
    });
  }

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (result.length > 0) {
        return res.json({
          success: false,
          message: "Email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        "INSERT INTO users(fullname,email,password) VALUES(?,?,?)",
        [fullname, email, hashedPassword],
        (err) => {
          if (err) {
            console.log(err);

            return res.json({
              success: false,
              message: "Signup Failed",
            });
          }

          res.json({
            success: true,
            message: "Signup Success",
          });
        }
      );
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (err) {
        return res.json({
          success: false,
          message: "Database Error",
        });
      }

      if (result.length === 0) {
        return res.json({
          success: false,
          message: "User Not Found",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(
        password,
        user.password
      );

      if (match) {
        res.json({
          success: true,
          message: "Login Success",
        });
      } else {
        res.json({
          success: false,
          message: "Wrong Password",
        });
      }
    }
  );
});

// Start Server
app.listen(5000, () => {
  console.log("=================================");
  console.log("Server running on port 5000");
  console.log("=================================");
});