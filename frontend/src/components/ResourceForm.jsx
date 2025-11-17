import React, { useState } from "react";

const defaultForm = {
  title: "",
  type: "tutorial",
  language: "EN",
  url: "",
  description: ""
};

const ResourceForm = ({ onAdd }) => {
  const [form, setForm] = useState(defaultForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      return alert("Vui lòng nhập tiêu đề");
    }
    setSubmitting(true);
    await onAdd(form);
    setSubmitting(false);
    setForm(defaultForm);
  };

  return (
    <form className="resource-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Tiêu đề *</label>
          <input
            type="text"
            name="title"
            placeholder="Ví dụ: BiLSTM-CRF for NER (Colab)"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Loại *</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="tutorial">Tutorial</option>
            <option value="paper">Paper</option>
            <option value="colab">Colab Notebook</option>
            <option value="github">GitHub Repo</option>
            <option value="video">Video</option>
            <option value="other">Khác</option>
          </select>
        </div>

        <div className="form-group">
          <label>Ngôn ngữ *</label>
          <select
            name="language"
            value={form.language}
            onChange={handleChange}
          >
            <option value="EN">EN</option>
            <option value="VI">VI</option>
            <option value="EN+VI">EN + VI</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Link (URL)</label>
          <input
            type="url"
            name="url"
            placeholder="https://..."
            value={form.url}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Mô tả ngắn</label>
          <textarea
            name="description"
            rows="2"
            placeholder="Ghi chú: nội dung chính, dùng cho phần nào của bài báo cáo..."
            value={form.description}
            onChange={handleChange}
          />
        </div>
      </div>

      <button className="btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Đang thêm..." : "Thêm tài nguyên"}
      </button>
    </form>
  );
};

export default ResourceForm;
