import React from "react";

const typeLabel = {
  tutorial: "Tutorial",
  paper: "Paper",
  colab: "Colab",
  github: "GitHub",
  video: "Video",
  other: "Khác"
};

const ResourceList = ({ resources, onDelete, isAuthenticated }) => {
  if (!isAuthenticated) {
    return (
      <p className="empty-text">
        Vui lòng đăng nhập để xem tài nguyên của bạn.
      </p>
    );
  }

  if (!resources.length) {
    return (
      <p className="empty-text">
        Chưa có tài nguyên nào. Thêm một vài link bài báo hoặc Colab thử nhé.
      </p>
    );
  }

  return (
    <div className="resource-list">
      {resources.map((r) => (
        <article key={r.id} className="resource-card">
          <header className="resource-header">
            <div>
              <h3>{r.title}</h3>
              <div className="resource-tags">
                <span className="pill pill-type">
                  {typeLabel[r.type] || r.type}
                </span>
                <span className="pill pill-lang">{r.language}</span>
              </div>
            </div>
            <button
              className="btn-icon"
              title="Xóa"
              onClick={() => onDelete(r.id)}
            >
              ✕
            </button>
          </header>

          {r.description && (
            <p className="resource-description">{r.description}</p>
          )}

          {r.url && (
            <a
              href={r.url}
              className="resource-link"
              target="_blank"
              rel="noreferrer"
            >
              Mở tài nguyên ↗
            </a>
          )}
        </article>
      ))}
    </div>
  );
};

export default ResourceList;
