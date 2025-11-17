const Database = require("better-sqlite3");

// Tạo file database sqlite trong thư mục backend
const db = new Database("lstm_ner.db");

// Tạo bảng resources lưu tài liệu liên quan LSTM & NER
db.exec(`
  CREATE TABLE IF NOT EXISTS resources (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT NOT NULL,       -- paper, tutorial, colab, github, ...
    language TEXT NOT NULL,   -- EN, VI, ...
    url TEXT,
    description TEXT
  );
`);

module.exports = db;
