# VeGo - Dự án Android APK & Đồng bộ dữ liệu

## Cấu trúc thư mục
- `01-app/` — Project Capacitor + Android (`www/` chứa 21 màn hình mobile, `android/` chứa mã nguồn Android).
- `02-server/` — Server Node.js đồng bộ dữ liệu (`vegoOrders`, `userPoints`, v.v.) và phục vụ Admin/Hub Dashboard.
- `03-source-goc/` — Mã nguồn gốc tải từ GitHub để tham khảo.
- `VeGo-debug.apk` — File cài đặt Android APK mới nhất.
- `start-vego-server.bat` — File chạy nhanh server tại `http://localhost:3000`.

## Cách test nhanh trên máy tính
1. Nhấp đúp chạy `start-vego-server.bat`.
2. Mở Chrome/Edge (`F12` → `Ctrl+Shift+M`) tại `http://localhost:3000/src/screens/Auth/splash-preview.html`.
3. Mở thêm Admin Dashboard tại `http://localhost:3000/adminvego/dashboard.html` (`admin` / `123456`).
