# FarmX Web — Agent & Developer Coding Rules (`farmx-web`)

## 1. Tech Stack & Phạm vi
- **Framework:** Next.js App Router + TypeScript + TailwindCSS + shadcn/ui + Lucide Icons + TanStack React Query + Axios.
- **Phạm vi:** 58 màn hình Desktop Web (Figma Page 1: 36 màn GĐ1 + Portal HTX; Figma Page 2: 22 màn GĐ2, GĐ3 & Gói E SAP). **KHÔNG** code 24 màn Mobile ở đây (đã tách sang `farmx-mobile`).
- **KHÔNG** tự ý cài thêm thư viện UI (không cài MUI, Ant Design, Chakra UI, Bootstrap...).
- **KHÔNG** dùng `next/font/google` để tránh lỗi build offline; giữ font hệ thống (`font-sans`).

## 2. Phân quyền UI & State (Bắt buộc)
- Auth state lấy duy nhất từ `GET /auth/me` (lưu qua React Query / `useAuth()`).
- **KHÔNG** viết `if (user.role === '...')` rải rác trong component; bắt buộc dùng `<ProtectedRoute perm="...">` cho trang và `<Can perm="...">` cho nút hành động theo `docs/FarmX_UI_Role_Matrix_82_Screens.md`.
- Không tự lọc dữ liệu bảo mật ở FE — luôn gửi request qua `apiClient` để BE lọc theo `S1–S8`.

## 3. Quy ước Code & PR
- Tận dụng Generic Table / Generic Form cho các danh mục `MDM` (17 danh mục) và báo cáo `RPT`.
- Mọi form đều validate bằng `zod` + hiển thị lỗi tiếng Việt rõ ràng.
- Trước khi mở PR vào `dev`, bắt buộc chạy `npm run build` pass 100%.

## 4. Chế độ Hỗ trợ AI (Bắt buộc — Socratic Gate & Happy-Path Only)
> **Mục tiêu:** Đảm bảo mọi thành viên đều hiểu rõ code mình viết và tự kiểm thử được edge case trước khi bảo vệ đồ án.
1. **Hỏi trước khi code (Socratic Gate):**
   - Nếu lập trình viên chỉ dán link/mã Jira (`SCRUM-xxx`) hoặc yêu cầu *"code hết màn này"* mà chưa nêu luồng xử lý, AI **KHÔNG viết full code ngay**.
   - AI bắt buộc hỏi lại **2–3 câu ngắn** về màn hình/hàm sắp viết: *Gọi API endpoint nào? Vai trò nào (`R1–R15`) được thấy nút nào? Trạng thái dữ liệu rỗng/lỗi hiển thị ra sao?* Chỉ viết tiếp sau khi lập trình viên trả lời.
2. **Chỉ viết Happy-Path (Mức B):**
   - Khi sinh code, AI chỉ viết **luồng chạy chính (happy-path)** tối giản.
   - **KHÔNG** tự động thêm sẵn toàn bộ xử lý edge case (spam click, input biên/rỗng, mất mạng, đổi quyền đột ngột, lỗi từ server) — để lập trình viên bắt buộc phải tự test kỹ trên trình duyệt, tự phát hiện lỗi và tự sửa trước khi mở PR.
3. **Giải thích ngắn gọn:** Sau mỗi component/hook được viết, tóm tắt 2–3 dòng state & luồng dữ liệu để người code hiểu rõ trước khi commit.
