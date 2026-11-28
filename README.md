# Learning English with Ms. Trang – Luyện thi Cambridge A2 Flyers

Website tĩnh (HTML/CSS/JS thuần) chạy trên GitHub Pages. Giai đoạn 1: khung giao diện + điều hướng + lưu tiến độ.

## Chạy thử ở máy
Bấm đúp `index.html`, hoặc trong thư mục này chạy `python3 -m http.server` rồi mở http://localhost:8000.

## Đưa lên GitHub Pages
1. Tạo repository Public tên `learning-english-with-ms-trang` (GitHub không cho dấu cách và dấu chấm trong link).
2. Add file → Upload files → kéo toàn bộ nội dung thư mục này vào → Commit changes.
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Sau 1–3 phút mở https://TÊN-TÀI-KHOẢN.github.io/learning-english-with-ms-trang/ (nếu trang cũ, bấm Ctrl+F5).

## Cấu trúc
- `js/parts.js`: danh sách Part của từng kỹ năng (sửa chữ ở đây)
- `js/storage.js`: lưu sao, streak, sổ lỗi sai
- `data/`: nơi đặt bài tập JSON (từ giai đoạn 2)
