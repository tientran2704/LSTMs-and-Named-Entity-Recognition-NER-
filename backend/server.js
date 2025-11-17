const express = require("express");
const cors = require("cors");
const db = require("./db");
const authRoutes = require("./routes/auth");
const { authenticateToken } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Auth routes
app.use("/api/auth", authRoutes);

// GET: lấy danh sách tài nguyên (chỉ của user đã đăng nhập)
app.get("/api/resources", authenticateToken, (req, res) => {
  const rows = db
    .prepare("SELECT * FROM resources WHERE user_id = ? ORDER BY id DESC")
    .all(req.user.id);
  res.json(rows);
});

// POST: thêm tài nguyên mới (cần đăng nhập)
app.post("/api/resources", authenticateToken, (req, res) => {
  const { title, type, language, url, description } = req.body;

  if (!title || !type || !language) {
    return res
      .status(400)
      .json({ message: "title, type, language là bắt buộc" });
  }

  const stmt = db.prepare(
    "INSERT INTO resources (user_id, title, type, language, url, description) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const info = stmt.run(
    req.user.id,
    title,
    type,
    language,
    url || "",
    description || ""
  );

  const inserted = db
    .prepare("SELECT * FROM resources WHERE id = ?")
    .get(info.lastInsertRowid);

  res.status(201).json(inserted);
});

// DELETE: xóa tài nguyên (chỉ user tạo mới xóa được)
app.delete("/api/resources/:id", authenticateToken, (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ message: "ID không hợp lệ" });

  // Kiểm tra resource có thuộc về user không
  const resource = db.prepare("SELECT * FROM resources WHERE id = ?").get(id);
  
  if (!resource) {
    return res.status(404).json({ message: "Không tìm thấy resource" });
  }

  if (resource.user_id !== req.user.id) {
    return res.status(403).json({ message: "Bạn không có quyền xóa tài nguyên này" });
  }

  const stmt = db.prepare("DELETE FROM resources WHERE id = ?");
  const info = stmt.run(id);

  res.json({ message: "Đã xóa", id });
});

// Không seed dữ liệu mẫu nữa - mỗi user phải tự thêm tài nguyên của mình

app.listen(PORT, () => {
  console.log(`✅ Backend đang chạy tại http://localhost:${PORT}`);
});
