import React, { useEffect, useState } from "react";
import Hero from "./components/Hero";
import InfoSection from "./components/InfoSection";
import ResourceForm from "./components/ResourceForm";
import ResourceList from "./components/ResourceList";

const App = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "/api";

  const fetchResources = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/resources`);
      const data = await res.json();
      setResources(data);
    } catch (err) {
      console.error(err);
      alert("Không tải được danh sách tài nguyên!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleAdd = async (payload) => {
    try {
      const res = await fetch(`${API_URL}/resources`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Lỗi thêm tài nguyên");
      }

      const newItem = await res.json();
      setResources((prev) => [newItem, ...prev]);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Bạn có chắc muốn xóa tài nguyên này?")) return;
    try {
      const res = await fetch(`${API_URL}/resources/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Xóa thất bại");
      setResources((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="page">
      <header className="navbar">
        <div className="logo">LSTM & NER</div>
        <nav className="nav-links">
          <a href="#intro">Giới thiệu</a>
          <a href="#lstm">LSTM</a>
          <a href="#ner">NER</a>
          <a href="#resources">Tài nguyên</a>
        </nav>
      </header>

      <main>
        <Hero />

        <InfoSection />

        <section id="resources" className="section section-narrow">
          <h2 className="section-title">Tài nguyên học LSTM & NER</h2>
          <p className="section-subtitle">
            Lưu lại bài báo, tutorial, notebook Colab, GitHub repo… phục vụ cho
            việc học và làm báo cáo.
          </p>

          <ResourceForm onAdd={handleAdd} />

          {loading ? (
            <p className="loading-text">Đang tải dữ liệu...</p>
          ) : (
            <ResourceList resources={resources} onDelete={handleDelete} />
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} LSTMs & Named Entity Recognition</p>
        <p className="footer-small">
          Demo project sử dụng React + Node.js + SQLite.
        </p>
      </footer>
    </div>
  );
};

export default App;
