import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./components/Login";
import Register from "./components/Register";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        LSTM & NER
      </Link>
      <nav className="nav-links">
        <a href="#intro">Giới thiệu</a>
        <a href="#lstm">LSTM</a>
        <a href="#ner">NER</a>
        <a href="#resources">Tài nguyên</a>
        {isAuthenticated ? (
          <>
            <div className="user-info">
              <span>Xin chào, <strong>{user?.username}</strong></span>
            </div>
            <button className="btn-logout" onClick={handleLogout}>
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
          </>
        )}
      </nav>
    </header>
  );
};

const AppContent = () => {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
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

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
};

export default App;
