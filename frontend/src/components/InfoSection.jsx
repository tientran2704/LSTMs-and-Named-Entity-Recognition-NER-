import React from "react";

const InfoSection = () => {
  return (
    <section className="section section-narrow">
      <h2 className="section-title">Tổng quan LSTM & NER</h2>
      <div className="info-grid">
        <div className="info-card">
          <h3>LSTM là gì?</h3>
          <p>
            LSTM (Long Short-Term Memory) là một kiến trúc RNN đặc biệt giúp mô
            hình ghi nhớ thông tin dài hạn và giảm hiện tượng{" "}
            <em>vanishing gradient</em>. Rất phù hợp cho dữ liệu chuỗi như văn
            bản.
          </p>
          <ul>
            <li>Ghi nhớ ngữ cảnh xa trong câu.</li>
            <li>Gồm các cổng: forget, input, output.</li>
            <li>Ứng dụng trong NER, machine translation, captioning,…</li>
          </ul>
        </div>

        <div className="info-card">
          <h3>Named Entity Recognition (NER)</h3>
          <p>
            NER là bài toán gán nhãn thực thể (Person, Location, Organization…)
            cho từng token trong câu, thường dùng các schema như BIO/BILOU.
          </p>
          <ul>
            <li>Phát hiện & phân loại thực thể.</li>
            <li>Hỗ trợ hệ thống hỏi đáp, trích xuất thông tin,…</li>
            <li>
              Thường kết hợp embedding + LSTM/BiLSTM + CRF cho kết quả tốt.
            </li>
          </ul>
        </div>

        <div className="info-card">
          <h3>Pipeline cơ bản</h3>
          <ol>
            <li>Tiền xử lý & gán nhãn dữ liệu (BIO tags).</li>
            <li>Word embedding (Word2Vec, GloVe, FastText,…).</li>
            <li>BiLSTM để mô hình hóa ngữ cảnh hai chiều.</li>
            <li>Lớp Dense/CRF dự đoán nhãn cho mỗi token.</li>
          </ol>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
