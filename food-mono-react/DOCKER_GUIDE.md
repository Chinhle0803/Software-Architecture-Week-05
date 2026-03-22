# Food Delivery App - Docker Setup Guide

## 🚀 Development Mode (Hot Reload Enabled)

### Chạy lần đầu tiên:
```bash
docker-compose -f docker-compose.dev.yml up --build
```

### Lần tiếp theo (không cần build lại):
```bash
docker-compose -f docker-compose.dev.yml up
```

### Dừng containers:
```bash
docker-compose -f docker-compose.dev.yml down
```

**Lợi ích:**
- ✅ Hot reload cho cả Frontend (React) và Backend (NodeJS)
- ✅ Thay đổi code → Tự động update không cần restart
- ✅ Volumes được mount tự động
- ✅ Development nhanh hơn

---

## 📦 Production Mode

### Build và chạy:
```bash
docker-compose -f docker-compose.prod.yml up --build
```

**Đặc điểm:**
- ✅ Không có volumes (code được build vào image)
- ✅ NODE_ENV=production
- ✅ Auto restart nếu container crash
- ✅ Tối ưu hóa cho production

---

## 🔧 Default Mode (Hybrid)

Sử dụng `docker-compose.yml` (mặc định):
```bash
docker-compose up --build
```

Có volumes cho development nhưng cũng có thể dùng cho production.

---

## 📍 Truy cập ứng dụng

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

---

## 🛠️ Các câu lệnh hữu ích

### View logs:
```bash
# Tất cả services
docker-compose -f docker-compose.dev.yml logs -f

# Chỉ frontend
docker-compose -f docker-compose.dev.yml logs -f frontend

# Chỉ backend
docker-compose -f docker-compose.dev.yml logs -f backend
```

### Rebuild container:
```bash
docker-compose -f docker-compose.dev.yml up --build
```

### Xóa containers, volumes:
```bash
docker-compose -f docker-compose.dev.yml down -v
```

### Restart service:
```bash
docker-compose -f docker-compose.dev.yml restart frontend
docker-compose -f docker-compose.dev.yml restart backend
```

---

## 📝 Cấu hình Hot Reload

### Frontend (React):
- `CHOKIDAR_USEPOLLING=true`: Hỗ trợ file watching trên Docker
- `WDS_SOCKET_HOST/PORT/PATH`: Cấu hình WebSocket cho live reload

### Backend (Node):
- `nodemon`: Tự động restart server khi code thay đổi
- `NODE_ENV=development`: Development mode

---

## ⚙️ Troubleshooting

### Container không khởi động:
```bash
# Kiểm tra logs
docker-compose -f docker-compose.dev.yml logs backend
docker-compose -f docker-compose.dev.yml logs frontend

# Xóa và build lại
docker-compose -f docker-compose.dev.yml down
docker-compose -f docker-compose.dev.yml up --build
```

### Port bị chiếm dụng:
```bash
# Thay đổi port trong docker-compose.yml
# hoặc kill process sử dụng port
# Windows: netstat -ano | findstr :3000
```

### Hot reload không hoạt động:
- Đảm bảo volumes được mount: `./frontend:/app`
- Kiểm tra `CHOKIDAR_USEPOLLING=true` trong frontend
- Restart container

---

## 📚 References

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Nodemon GitHub](https://github.com/remy/nodemon)
- [Create React App - Docker Setup](https://create-react-app.dev/)
