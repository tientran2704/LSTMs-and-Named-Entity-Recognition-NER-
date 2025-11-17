import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import InfoSection from "../components/InfoSection";
import ResourceForm from "../components/ResourceForm";
import ResourceList from "../components/ResourceList";
import { useAuth } from "../context/AuthContext";

const Home = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { token, isAuthenticated } = useAuth();

  const API_URL = import.meta.env.VITE_API_URL || "/api";

  const fetchResources = useCallback(async () => {
    // Chỉ fetch nếu đã đăng nhập
    if (!isAuthenticated || !token) {
      setResources([]);
      setLoading(false);
      setError("");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}/resources`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          // Token không hợp lệ, clear resources
          setResources([]);
          setError("");
          return;
        }
        // Kiểm tra xem response có phải JSON không
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          throw new Error(err.message || "Không tải được danh sách tài nguyên");
        } else {
          throw new Error("Lỗi kết nối đến server");
        }
      }

      const data = await res.json();
      setResources(data || []);
      setError(""); // Không có lỗi nếu response thành công (kể cả khi mảng rỗng)
    } catch (err) {
      console.error("Fetch resources error:", err);
      setResources([]);
      // Chỉ hiển thị lỗi khi thực sự có lỗi kết nối/server
      // Không hiển thị lỗi nếu là lỗi 401/403 (token không hợp lệ)
      if (err.message && !err.message.includes("401") && !err.message.includes("403")) {
        // Kiểm tra xem có phải lỗi network không
        if (err.message.includes("Failed to fetch") || err.message.includes("NetworkError") || err.message.includes("kết nối")) {
          setError("Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.");
        } else {
          setError("Không thể tải danh sách tài nguyên. Vui lòng thử lại.");
        }
      } else {
        setError(""); // Token không hợp lệ - không hiển thị lỗi
      }
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, token, API_URL]);

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  const handleAdd = async (payload) => {
    if (!isAuthenticated) {
      setError("Vui lòng đăng nhập để thêm tài nguyên");
      return;
    }

    try {
      setError("");
      const res = await fetch(`${API_URL}/resources`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          throw new Error(err.message || "Lỗi thêm tài nguyên");
        } else {
          throw new Error("Lỗi kết nối đến server");
        }
      }

      const newItem = await res.json();
      setError("");
      // Fetch lại danh sách để đảm bảo đồng bộ với server
      await fetchResources();
    } catch (err) {
      console.error("Add resource error:", err);
      setError(err.message || "Không thể thêm tài nguyên");
    }
  };

  const handleDelete = async (id) => {
    if (!isAuthenticated) {
      setError("Vui lòng đăng nhập để xóa tài nguyên");
      return;
    }

    if (!confirm("Bạn có chắc muốn xóa tài nguyên này?")) return;
    try {
      setError("");
      const res = await fetch(`${API_URL}/resources/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (!res.ok) {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const err = await res.json();
          throw new Error(err.message || "Xóa thất bại");
        } else {
          throw new Error("Lỗi kết nối đến server");
        }
      }
      setError("");
      // Fetch lại danh sách để đảm bảo đồng bộ với server
      await fetchResources();
    } catch (err) {
      console.error("Delete resource error:", err);
      setError(err.message || "Không thể xóa tài nguyên");
    }
  };

  return (
    <>
      <Hero />

      <InfoSection />

      <section id="resources" className="section section-narrow">
        <h2 className="section-title">Tài nguyên học LSTM & NER</h2>
        <p className="section-subtitle">
          {isAuthenticated 
            ? "Quản lý tài nguyên của bạn: bài báo, tutorial, notebook Colab, GitHub repo…"
            : "Vui lòng đăng nhập để xem và quản lý tài nguyên của bạn."
          }
        </p>

        {error && (
          <div className="error-message" style={{ marginBottom: "20px" }}>
            {error}
          </div>
        )}

        {isAuthenticated ? (
          <ResourceForm onAdd={handleAdd} />
        ) : (
          <div style={{ 
            padding: "20px", 
            background: "rgba(99, 102, 241, 0.1)", 
            borderRadius: "var(--radius-lg)",
            textAlign: "center",
            marginBottom: "30px"
          }}>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>
              Vui lòng <Link to="/login" style={{ color: "var(--accent)" }}>đăng nhập</Link> để thêm tài nguyên
            </p>
          </div>
        )}

        {loading ? (
          <p className="loading-text">Đang tải dữ liệu...</p>
        ) : (
          <ResourceList 
            resources={resources} 
            onDelete={handleDelete}
            isAuthenticated={isAuthenticated}
          />
        )}
      </section>
    </>
  );
};

export default Home;

