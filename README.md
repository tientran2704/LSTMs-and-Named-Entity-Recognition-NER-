# LSTMs and Named Entity Recognition (NER) Web Application

Ứng dụng web quản lý tài nguyên học tập về LSTM và Named Entity Recognition trong Xử lý Ngôn ngữ Tự nhiên.

## 🚀 Tính năng

- Giới thiệu về LSTM và NER
- **Đăng ký & Đăng nhập** với JWT authentication
- Quản lý tài nguyên học tập (thêm, xem, xóa)
- Phân loại tài nguyên theo loại (tutorial, paper, colab, github, video...)
- Hỗ trợ đa ngôn ngữ (EN, VI)
- Phân quyền: chỉ user đã đăng nhập mới thêm/xóa được tài nguyên
- **Mỗi user có danh sách tài nguyên riêng** - không trùng lặp giữa các user

## 🛠️ Công nghệ

- **Frontend**: React 18 + Vite + React Router
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)
- **Authentication**: JWT (jsonwebtoken) + bcryptjs

---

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

---

## 🔐 Tính năng Đăng ký & Đăng nhập

Ứng dụng đã tích hợp đầy đủ chức năng đăng ký và đăng nhập:

### Tính năng

1. **Đăng ký tài khoản mới**
   - Username (duy nhất)
   - Email (duy nhất)
   - Password (tối thiểu 6 ký tự)
   - Xác nhận password

2. **Đăng nhập**
   - Đăng nhập bằng username hoặc email
   - Lưu token JWT (7 ngày)
   - Tự động kiểm tra token khi reload trang

3. **Bảo mật**
   - Password được hash bằng bcrypt (10 rounds)
   - JWT token để xác thực
   - Token được lưu trong localStorage
   - API endpoints được bảo vệ bằng middleware authenticateToken

4. **Phân quyền**
   - Chỉ user đã đăng nhập mới thêm được tài nguyên
   - Chỉ user tạo resource mới xóa được resource đó
   - Mỗi user chỉ thấy tài nguyên của chính họ

### Cách sử dụng

1. **Đăng ký:**
   - Click "Đăng ký" trên navbar
   - Điền thông tin: username, email, password
   - Click "Đăng ký"
   - Sau khi đăng ký thành công, chuyển đến trang đăng nhập

2. **Đăng nhập:**
   - Click "Đăng nhập" trên navbar
   - Nhập username/email và password
   - Click "Đăng nhập"
   - Sau khi đăng nhập, có thể thêm/xóa tài nguyên

3. **Đăng xuất:**
   - Click "Đăng xuất" trên navbar
   - Token sẽ bị xóa, cần đăng nhập lại để thêm/xóa tài nguyên

### API Endpoints

#### POST `/api/auth/register`
Đăng ký user mới
```json
{
  "username": "user123",
  "email": "user@example.com",
  "password": "password123"
}
```

#### POST `/api/auth/login`
Đăng nhập
```json
{
  "username": "user123",
  "password": "password123"
}
```

#### GET `/api/auth/me`
Lấy thông tin user hiện tại (cần token)
```
Headers: Authorization: Bearer <token>
```

### Cấu trúc Code

**Backend:**
- `backend/routes/auth.js` - API đăng ký/đăng nhập
- `backend/middleware/auth.js` - Middleware xác thực JWT
- `backend/db.js` - Bảng users trong database

**Frontend:**
- `frontend/src/context/AuthContext.jsx` - Context quản lý auth state
- `frontend/src/components/Login.jsx` - Component đăng nhập
- `frontend/src/components/Register.jsx` - Component đăng ký
- `frontend/src/pages/Home.jsx` - Trang chủ với logic phân quyền

---

## 🔒 Tài nguyên riêng cho từng User

### Tính năng

1. **Mỗi user chỉ thấy tài nguyên của mình**
   - Khi đăng nhập, user chỉ thấy tài nguyên mà họ đã thêm
   - Không thấy tài nguyên của user khác
   - Không có tài nguyên trùng lặp giữa các user

2. **Chưa đăng nhập = Không thấy gì**
   - Nếu chưa đăng nhập, không hiển thị tài nguyên nào
   - Phải đăng nhập mới thấy được tài nguyên của mình

3. **Mỗi user tự quản lý tài nguyên**
   - User A thêm tài nguyên → chỉ User A thấy
   - User B đăng nhập → không thấy tài nguyên của User A
   - User B phải tự thêm tài nguyên của mình

### Luồng hoạt động

1. **User chưa đăng nhập:**
   - Vào trang → Không thấy tài nguyên nào
   - Thông báo: "Vui lòng đăng nhập để xem tài nguyên của bạn"

2. **User đăng nhập:**
   - Đăng nhập thành công → Tự động fetch tài nguyên của user đó
   - Nếu chưa có tài nguyên → Hiển thị "Chưa có tài nguyên nào"
   - Có thể thêm tài nguyên mới

3. **User thêm tài nguyên:**
   - Thêm tài nguyên → Lưu với `user_id` của user hiện tại
   - Tự động refresh danh sách → Hiển thị tài nguyên vừa thêm

4. **User đăng xuất:**
   - Đăng xuất → Danh sách tài nguyên bị xóa
   - Hiển thị thông báo yêu cầu đăng nhập

5. **User khác đăng nhập:**
   - Đăng nhập bằng tài khoản khác → Chỉ thấy tài nguyên của tài khoản đó
   - Không thấy tài nguyên của user trước

---

## 🔄 Database Migration

### Thêm cột user_id

Đã thêm migration script tự động vào `backend/db.js` để:
- Kiểm tra xem bảng `resources` đã có cột `user_id` chưa
- Nếu chưa có → Tự động thêm cột `user_id`
- Migration chỉ chạy một lần khi server khởi động

### Cách sửa lỗi nếu gặp lỗi "table resources has no column named user_id"

1. **Restart Backend Server:**
   ```bash
   cd backend
   npm start
   ```

2. Kiểm tra console - bạn sẽ thấy:
   ```
   🔄 Migrating database: Adding user_id column to resources table...
   ✅ Migration completed: user_id column added
   ```

3. **Nếu vẫn lỗi:**
   - Xóa database cũ và tạo lại (mất hết data):
     ```bash
     cd backend
     rm lstm_ner.db
     npm start
     ```
   - Hoặc xóa các resource cũ:
     ```sql
     DELETE FROM resources WHERE user_id IS NULL;
     ```

**Lưu ý:**
- Các resource cũ (đã tạo trước khi có user_id) sẽ có `user_id = NULL`
- Các resource này sẽ không hiển thị cho bất kỳ user nào
- Chỉ các resource mới (sau khi migration) mới hiển thị cho user tạo ra chúng

---

## 🌐 Deploy lên Render.com

### Bước 1: Push code lên GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/tientran2704/LSTMs-and-Named-Entity-Recognition-NER-.git
git push -u origin main
```

### Bước 2: Deploy Backend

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

### Bước 3: Deploy Frontend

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
   - **Value**: URL backend từ bước 2 (ví dụ: `https://lstm-ner-backend.onrender.com`)
5. Click **"Create Static Site"**

### Bước 4: Hoàn tất

Sau khi deploy, frontend sẽ tự động sử dụng API URL từ environment variable `VITE_API_URL`.

---

## 📝 Commands để điền vào Render

### Backend (Web Service)

**Nếu Root Directory = `backend`:**
- **Build Command**: `npm install`
- **Start Command**: `node server.js`

**Nếu Root Directory = `.` (root của repo):**
- **Build Command**: `cd backend && npm install`
- **Start Command**: `cd backend && node server.js`

### Frontend (Static Site)

**Nếu Root Directory = `frontend`:**
- **Build Command**: `npm install && npm run build`
- **Start Command**: (để trống - không cần điền cho Static Site)
- **Publish Directory**: `dist`

**Nếu Root Directory = `.` (root của repo):**
- **Build Command**: `cd frontend && npm install && npm run build`
- **Start Command**: (để trống)

### Checklist để tránh lỗi

**Backend (Web Service):**
- ✅ Root Directory: `backend`
- ✅ Build Command: `npm install`
- ✅ Start Command: `node server.js` (KHÔNG dùng yarn)
- ✅ Runtime: Node

**Frontend (Static Site):**
- ✅ Root Directory: `frontend`
- ✅ Build Command: `npm install && npm run build`
- ✅ Publish Directory: `dist`
- ✅ Start Command: (trống)

---

## 🔧 Troubleshooting

### Lỗi: "Couldn't find a package.json file"

**Nguyên nhân:** Root Directory hoặc Start Command không đúng

**Cách sửa:**
1. Vào Render Dashboard → Chọn service
2. Vào tab **"Settings"**
3. Kiểm tra:
   - **Root Directory**: Phải là `backend` (cho backend) hoặc `frontend` (cho frontend)
   - **Start Command**: Phải là `node server.js` (KHÔNG dùng `yarn start`)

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

---

## 📝 Lưu ý

- Render free tier có thể sleep sau 15 phút không hoạt động
- Lần đầu truy cập sau khi sleep có thể mất 30-60 giây để wake up
- Database SQLite sẽ bị reset khi service restart (nên dùng PostgreSQL cho production)
- Đảm bảo CORS đã được cấu hình đúng trong backend
- JWT_SECRET mặc định là "your-secret-key-change-in-production" - nên đổi khi deploy production bằng cách set environment variable `JWT_SECRET`

---

## 📄 License

MIT
