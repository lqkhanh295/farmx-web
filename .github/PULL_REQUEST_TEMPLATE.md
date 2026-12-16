## Mô tả PR
- Jira Ticket: `SCRUM-___`
- Màn hình Figma (Page 1 hoặc Page 2): `1A-__ / 1B-__ / ... / HTX-__ / 2A-__ / 3A-__ / E-__`

## Giải thích code của bạn (Bắt buộc — Không điền sẽ bị từ chối merge)
1. **Luồng dữ liệu & state chính** của màn hình này đi qua những file/component/API nào?
   - ...
2. **Các edge case bạn đã tự test** (form rỗng, spam click, đổi role `R1–R15`, API trả lỗi 400/403/500...) và lỗi bạn đã tự phát hiện & sửa là gì?
   - ...
3. **Đoạn logic nào phức tạp / dễ gây lỗi nhất** trong PR này?
   - ...

## Checklist tự kiểm tra
- [ ] Chạy `npm run build` pass 100% (không lỗi TypeScript / ESLint)
- [ ] Đã bọc trang bằng `<ProtectedRoute>` và bọc nút hành động bằng `<Can perm="...">` theo ma trận 15 vai trò
- [ ] Chỉ gọi API qua `apiClient` chung + React Query (không hardcode URL localhost trong component)
- [ ] Đã xử lý đủ 3 trạng thái: Loading, Empty, Error (toast thông báo lỗi rõ ràng)
- [ ] Không tự cài thêm UI library ngoài TailwindCSS + shadcn/ui + Lucide
