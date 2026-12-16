## Mô tả PR
- Jira Ticket: `SCRUM-___`
- Màn hình Figma (Page 1 hoặc Page 2): `1A-__ / 1B-__ / ... / HTX-__ / 2A-__ / 3A-__ / E-__`

## Checklist tự kiểm tra
- [ ] Chạy `npm run build` pass 100% (không lỗi TypeScript / ESLint)
- [ ] Đã bọc trang bằng `<ProtectedRoute>` và bọc nút hành động bằng `<Can perm="...">` theo ma trận 15 vai trò
- [ ] Chỉ gọi API qua `apiClient` chung + React Query (không hardcode URL localhost trong component)
- [ ] Đã xử lý đủ 3 trạng thái: Loading, Empty, Error (toast thông báo lỗi rõ ràng)
- [ ] Không tự cài thêm UI library ngoài TailwindCSS + shadcn/ui + Lucide
