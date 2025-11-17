const Database = require("better-sqlite3");

// Tạo file database sqlite trong thư mục backend
const db = new Database("lstm_ner.db");

// Tạo bảng users cho authentication
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Tạo bảng resources lưu tài liệu liên quan LSTM & NER
db.exec(`
  CREATE TABLE IF NOT EXISTS resources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT NOT NULL,
    type TEXT NOT NULL,       -- paper, tutorial, colab, github, ...
    language TEXT NOT NULL,   -- EN, VI, ...
    url TEXT,
    description TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Migration: Thêm cột user_id nếu bảng đã tồn tại nhưng chưa có cột này
try {
  const tableInfo = db.prepare("PRAGMA table_info(resources)").all();
  const hasUserId = tableInfo.some(col => col.name === "user_id");
  
  if (!hasUserId) {
    console.log("🔄 Migrating database: Adding user_id column to resources table...");
    db.exec(`
      ALTER TABLE resources ADD COLUMN user_id INTEGER;
    `);
    console.log("✅ Migration completed: user_id column added");
  }
} catch (error) {
  console.error("Migration error:", error);
}

module.exports = db;
