const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");
const { JWT_SECRET } = require("../middleware/auth");

const router = express.Router();

// Đăng ký
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Vui lòng điền đầy đủ thông tin"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Mật khẩu phải có ít nhất 6 ký tự"
      });
    }

    // Kiểm tra username hoặc email đã tồn tại
    const existingUser = db
      .prepare("SELECT * FROM users WHERE username = ? OR email = ?")
      .get(username, email);

    if (existingUser) {
      return res.status(400).json({
        message: "Username hoặc email đã tồn tại"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user mới
    const stmt = db.prepare(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)"
    );
    const info = stmt.run(username, email, hashedPassword);

    const newUser = db.prepare("SELECT id, username, email FROM users WHERE id = ?").get(info.lastInsertRowid);

    res.status(201).json({
      message: "Đăng ký thành công",
      user: newUser
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
});

// Đăng nhập
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        message: "Vui lòng nhập username và password"
      });
    }

    // Tìm user
    const user = db.prepare("SELECT * FROM users WHERE username = ? OR email = ?").get(username, username);

    if (!user) {
      return res.status(401).json({
        message: "Username hoặc password không đúng"
      });
    }

    // Kiểm tra password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        message: "Username hoặc password không đúng"
      });
    }

    // Tạo JWT token
    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Đăng nhập thành công",
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
});

// Lấy thông tin user hiện tại (cần authenticate)
router.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Token không tồn tại" });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Token không hợp lệ" });
      }

      const user = db.prepare("SELECT id, username, email, created_at FROM users WHERE id = ?").get(decoded.id);

      if (!user) {
        return res.status(404).json({ message: "User không tồn tại" });
      }

      res.json({ user });
    });
  } catch (error) {
    console.error("Get me error:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
});

module.exports = router;

