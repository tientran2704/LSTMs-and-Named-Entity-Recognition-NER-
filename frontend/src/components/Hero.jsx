import React from "react";

const Hero = () => {
  return (
    <section id="intro" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>
          LSTMs and <span>Named Entity Recognition</span>
        </h1>
        <p>
          Minh hoạ cách áp dụng <strong>LSTM</strong> cho bài toán{" "}
          <strong>NER</strong> trong Xử lý Ngôn ngữ Tự nhiên. Giao diện trực
          quan, có backend + database để lưu tài nguyên học tập.
        </p>
        <div className="hero-tags">
          <span>Deep Learning</span>
          <span>NLP</span>
          <span>Sequence Labeling</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
