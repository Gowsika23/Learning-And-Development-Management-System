import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db.js";
import "dotenv/config";

const router = Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { company_id, name, email, password, role = "employee" } = req.body;
    if (!company_id || !name || !email || !password)
      return res.status(400).json({ message: "Missing fields" });

    // Check if email already exists
    const [ex] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (ex.length) return res.status(409).json({ message: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);

    // Insert user into database including company_id
    const [result] = await pool.query(
      "INSERT INTO users(company_id, name, email, password_hash, role) VALUES (?,?,?,?,?)",
      [company_id, name, email, hash, role]
    );

    res.status(201).json({ id: result.insertId, message: "Registered" });
  } catch (e) {
    console.error("Register error:", e);
    res.status(500).json({ message: "Registration failed" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
    if (!rows.length) return res.status(401).json({ message: "Invalid credentials" });

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, company_id: user.company_id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: { id: user.id, company_id: user.company_id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ message: "Login failed" });
  }
});

export default router;
