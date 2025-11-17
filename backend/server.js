const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET: lấy danh sách tài nguyên
app.get("/api/resources", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM resources ORDER BY id DESC")
    .all();
  res.json(rows);
});

// POST: thêm tài nguyên mới
app.post("/api/resources", (req, res) => {
  const { title, type, language, url, description } = req.body;

  if (!title || !type || !language) {
    return res
      .status(400)
      .json({ message: "title, type, language là bắt buộc" });
  }

  const stmt = db.prepare(
    "INSERT INTO resources (title, type, language, url, description) VALUES (?, ?, ?, ?, ?)"
  );
  const info = stmt.run(title, type, language, url || "", description || "");

  const inserted = db
    .prepare("SELECT * FROM resources WHERE id = ?")
    .get(info.lastInsertRowid);

  res.status(201).json(inserted);
});

// DELETE: xóa tài nguyên
app.delete("/api/resources/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!id) return res.status(400).json({ message: "ID không hợp lệ" });

  const stmt = db.prepare("DELETE FROM resources WHERE id = ?");
  const info = stmt.run(id);

  if (info.changes === 0) {
    return res.status(404).json({ message: "Không tìm thấy resource" });
  }

  res.json({ message: "Đã xóa", id });
});

// Seed dữ liệu mẫu lần đầu (tuỳ chọn)
function seedIfEmpty() {
  const count = db.prepare("SELECT COUNT(*) AS c FROM resources").get().c;
  if (count === 0) {
    const seed = db.prepare(
      "INSERT INTO resources (title, type, language, url, description) VALUES (?, ?, ?, ?, ?)"
    );

    seed.run(
      "Tutorial: LSTMs for Named Entity Recognition",
      "tutorial",
      "EN",
      "https://colab.research.google.com/",
      "Giới thiệu pipeline dùng LSTM cho bài toán NER cơ bản."
    );

    seed.run(
      "Bài viết tiếng Việt: Tổng quan LSTM và NER",
      "paper",
      "VI",
      "",
      "Tổng quan khái niệm LSTM, NER và ứng dụng trong NLP."
    );
  }
}

seedIfEmpty();

app.listen(PORT, () => {
  console.log(`✅ Backend đang chạy tại http://localhost:${PORT}`);
});
