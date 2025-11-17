# LSTMs and Named Entity Recognition (NER) Web Application

Ứng dụng web quản lý tài nguyên học tập về LSTM và Named Entity Recognition trong Xử lý Ngôn ngữ Tự nhiên.

## 🚀 Tính năng

- Giới thiệu về LSTM và NER
- Quản lý tài nguyên học tập (thêm, xem, xóa)
- Phân loại tài nguyên theo loại (tutorial, paper, colab, github, video...)
- Hỗ trợ đa ngôn ngữ (EN, VI)

## 🛠️ Công nghệ

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)

## 📦 Cài đặt Local

### Backend

```bash
cd backend
npm install
npm start
```

Backend chạy tại: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend chạy tại: `http://localhost:5173`

## 🌐 Deploy lên Render

### Bước 1: Push code lên GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tientran2704/LSTMs-and-Named-Entity-Recognition-NER-.git
git push -u origin main
```

### Bước 2: Deploy trên Render.com

1. **Đăng ký/Đăng nhập** tại [render.com](https://render.com)

2. **Deploy Backend:**
   - Vào Dashboard → New → Web Service
   - Connect repository: `tientran2704/LSTMs-and-Named-Entity-Recognition-NER-`
   - Cấu hình:
     - **Name**: `lstm-ner-backend`
     - **Root Directory**: `backend`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `node server.js`
     - **Plan**: Free
   - Click "Create Web Service"
   - Lưu lại URL backend (ví dụ: `https://lstm-ner-backend.onrender.com`)

3. **Deploy Frontend:**
   - Vào Dashboard → New → Static Site
   - Connect repository: `tientran2704/LSTMs-and-Named-Entity-Recognition-NER-`
   - Cấu hình:
     - **Name**: `lstm-ner-frontend`
     - **Root Directory**: `frontend`
     - **Build Command**: `npm install && npm run build`
     - **Publish Directory**: `dist`
     - **Plan**: Free
   - Thêm Environment Variable:
     - **Key**: `REACT_APP_API_URL`
     - **Value**: URL backend từ bước 2 (ví dụ: `https://lstm-ner-backend.onrender.com`)
   - Click "Create Static Site"

### Bước 3: Cập nhật Frontend để dùng API URL

Sau khi deploy, cần cập nhật `frontend/src/App.jsx` để sử dụng API URL từ environment variable.

## 📝 Lưu ý

- Render free tier có thể sleep sau 15 phút không hoạt động
- Database SQLite sẽ bị reset khi service restart (nên dùng PostgreSQL cho production)
- Đảm bảo CORS đã được cấu hình đúng trong backend

## 📄 License

MIT

