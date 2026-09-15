# Thân Nhật Minh — Portfolio

Portfolio tĩnh bằng HTML, CSS và JavaScript. Không cần backend, API key hay dịch vụ font/icon bên ngoài; nội dung và liên kết dự án vẫn đọc được khi JavaScript tắt.

## Chạy và kiểm tra

Yêu cầu Node.js 22 trở lên.

```sh
npm ci
npm run dev
```

Mở http://127.0.0.1:4173. Tạo bản deploy bằng `npm run build`, xem bản deploy bằng `npm run preview`.

```sh
npx playwright install chromium
npm test
npm run format:check
```

Windows có Microsoft Edge có thể dùng `$env:PLAYWRIGHT_CHANNEL='msedge'` trước `npm test` để dùng trình duyệt đã cài. Kiểm thử chạy trên bản build, kiểm tra responsive 320–1440px, theme, bộ lọc, menu bàn phím, storage bị chặn, reduced motion và đường dẫn con GitHub Pages.

## Deploy Vercel

Repo hiện khai báo website: https://minh-portfolio-sable.vercel.app. Việc repo khai báo URL không xác nhận tài khoản Vercel hoặc liên kết Git đang hoạt động.

1. Đẩy thay đổi lên repo `Minhthanne16/Minh-s-Portfolio-`.
2. Import repo vào Vercel, hoặc mở project Vercel đang kết nối repo này.
3. Framework Preset: **Other**; Root Directory: gốc repo; Node.js: **22.x**.
4. `vercel.json` cấu hình Build Command `npm run build`, Output Directory `dist`. Xóa các override cũ khác với cấu hình này nếu có.
5. Deploy. Nếu project đã kết nối Git và nhánh production là `main`, push lên `main` sẽ kích hoạt deployment theo cấu hình của Vercel.

Không cần biến môi trường. Các file HTML/CSS/JS và favicon đều dùng đường dẫn tương đối.

## Deploy GitHub Pages (tùy chọn)

Workflow `.github/workflows/pages.yml` chạy kiểm tra trên push/PR vào `main`. Deploy Pages được bật riêng để không gây lỗi cho repo chỉ dùng Vercel.

1. Trong repo GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. **Settings → Secrets and variables → Actions → Variables**: thêm `ENABLE_GITHUB_PAGES` với giá trị `true`.
3. Push `main` hoặc chọn **Actions → Verify and deploy portfolio → Run workflow**.
4. Sau khi workflow thành công, URL dự kiến: https://minhthanne16.github.io/Minh-s-Portfolio-/.

## Cập nhật nội dung

- Sửa thông tin cá nhân và các thẻ `.project-card` trong `index.html`.
- Hai dự án chính được ghi là **Team project / 2026**, không gán toàn bộ công việc của nhóm cho một cá nhân.
- Dữ liệu công nghệ/mô tả được đối chiếu README của [Flight Ticket](https://github.com/Minhthanne16/Flight_Ticket_Management-), [CareNest](https://github.com/khoakhongwibuuu/SE114-PROJECT) và [Movie Management](https://github.com/Minhthanne16/Movie_Management). [Unity Game](https://github.com/Minhthanne16/Game-Unity-top-down-shooting-) dựa trên tên repo và ngôn ngữ GitHub.
- Ảnh bìa Flight/CareNest là minh họa CSS/SVG theo chủ đề, không phải ảnh chụp ứng dụng thật.
- Khi thêm dự án, cập nhật số lượng hiển thị và `data-category` (`web`, `mobile`, `game`) cùng bộ lọc tương ứng.
- Chưa có email/CV thật được cung cấp: phần liên hệ dùng GitHub. Không có form gửi giả hoặc liên kết CV không tồn tại.
- Website không gọi GitHub API lúc chạy nên không phụ thuộc rate limit. Cập nhật dự án bằng cách sửa HTML và deploy lại.
- `scripts/build.mjs` chỉ chép các file public được liệt kê sang `dist`. Khi thêm asset mới, bổ sung vào danh sách `files` và danh sách preview `publicFiles`.

## Tài liệu triển khai

- [Vercel project configuration](https://vercel.com/docs/project-configuration)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
