# Hướng dẫn Deploy lên Render.com

## 📋 Chuẩn bị

1. Đảm bảo code đã được push lên GitHub repository:
   ```
   https://github.com/tientran2704/LSTMs-and-Named-Entity-Recognition-NER-.git
   ```

## 🚀 Bước 1: Deploy Backend

1. Đăng nhập vào [Render.com](https://render.com)
2. Click **"New +"** → Chọn **"Web Service"**
3. Connect GitHub repository của bạn
4. Điền thông tin:
   - **Name**: `lstm-ner-backend`
   - **Region**: Singapore (hoặc gần nhất)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free
5. Click **"Create Web Service"**
6. **Lưu lại URL backend** (ví dụ: `https://lstm-ner-backend.onrender.com`)

## 🌐 Bước 2: Deploy Frontend

1. Trong Render Dashboard, click **"New +"** → Chọn **"Static Site"**
2. Connect cùng GitHub repository
3. Điền thông tin:
   - **Name**: `lstm-ner-frontend`
   - **Branch**: `main`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Plan**: Free
4. Thêm Environment Variable:
   - **Key**: `VITE_API_URL`
   - **Value**: URL backend từ bước 1 (ví dụ: `https://lstm-ner-backend.onrender.com`)
5. Click **"Create Static Site"**

## ✅ Kiểm tra

1. Sau khi deploy xong, truy cập URL frontend
2. Kiểm tra xem có thể:
   - Xem danh sách tài nguyên
   - Thêm tài nguyên mới
   - Xóa tài nguyên

## 🔧 Troubleshooting

### Backend không chạy
- Kiểm tra logs trong Render Dashboard
- Đảm bảo PORT được set từ environment variable
- Kiểm tra database file có được tạo không

### Frontend không kết nối được API
- Kiểm tra environment variable `VITE_API_URL` đã được set chưa
- Đảm bảo CORS đã được enable trong backend
- Kiểm tra URL backend có đúng không

### Database bị mất dữ liệu
- Render free tier restart service khi không dùng → database SQLite sẽ bị reset
- Giải pháp: Dùng PostgreSQL (có thể add trong Render) hoặc upgrade plan

## 📝 Lưu ý

- Render free tier có thể sleep sau 15 phút không hoạt động
- Lần đầu truy cập sau khi sleep có thể mất 30-60 giây để wake up
- Database SQLite sẽ bị reset khi service restart (nên dùng PostgreSQL cho production)

