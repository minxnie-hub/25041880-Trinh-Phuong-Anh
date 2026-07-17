# Portfolio Trình Phương Anh

Portfolio học phần được xây dựng bằng Next.js, TypeScript và Tailwind CSS, xuất tĩnh để triển khai trên GitHub Pages.

## Chạy cục bộ

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Kiểm tra bản production

```bash
npm run typecheck
npm run build
```

Thư mục xuất tĩnh nằm tại `out/`.

## Deploy GitHub Pages

1. Đẩy source lên nhánh `main`.
2. Trong repository, mở **Settings → Pages**.
3. Chọn **Source: GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` sẽ tự tính `basePath` theo tên repository và triển khai thư mục `out/`.

## Ghi chú nguồn nội dung

- Cả 6 bài được chuyển trực tiếp từ tài liệu nguồn, giữ thứ tự chữ, ảnh minh chứng và bảng biểu.
- Bài 5 được bổ sung từ tệp PDF `Bài 5_ .pdf`, gồm đầy đủ nội dung báo cáo, bảng so sánh công cụ AI và infographic thành phẩm.

## Lưu ý cài đặt trên máy cá nhân
Project sử dụng npm public registry. Nếu từng cài bản ZIP cũ, hãy xóa `node_modules` và chạy lại `npm install`.
