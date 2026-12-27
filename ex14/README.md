# ex14 — Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu

Trang hiển thị sáu địa danh bằng lưới thẻ, ảnh minh họa và phần mô tả theo đề bài.

## Thành phần chính

- Danh sách địa danh được đặt trong module dữ liệu riêng.
- Ảnh tải trễ và khai báo đúng kích thước hiển thị.
- Có nội dung dự phòng nếu JavaScript không chạy.
- Bố cục thích ứng với màn hình nhỏ và hỗ trợ giao diện tối theo thiết bị.

## Cấu trúc

- `index.html` — cấu trúc trang và nội dung dự phòng.
- `css/style.css` — bố cục, màu sắc, responsive và dark mode.
- `js/places.js` — dữ liệu sáu kỳ quan.
- `js/script.js` — dựng các thẻ từ dữ liệu.
- `images/` — sáu ảnh minh họa SVG đang được dùng.

## Chạy thử

Từ thư mục gốc repository, chạy:

```sh
python -m http.server 8000
```

Mở `http://localhost:8000/ex14/` trong trình duyệt. Module JavaScript cần được tải qua HTTP.

## Tác giả

Nguyễn Tiến Thành
