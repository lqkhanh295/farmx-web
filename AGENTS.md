# GrowerLink Web — Agent & Developer Coding Rules (`farmx-web`)

## 1. Tech Stack & Phạm vi chính thức (`1B + 1C` · 60 FR)
- **Framework:** Next.js App Router + TypeScript + TailwindCSS + shadcn/ui + Lucide Icons + TanStack React Query + Axios + **MapLibre GL JS** (Vector Tiles MVT).
- **Phạm vi duy nhất:** **Company Web Console** (`W-01`..`W-12`) và **Cooperative Portal** (`H-01`..`H-06`) thuộc **GrowerLink Packages 1B & 1C** (xem `docs/README.md` và `docs/GrowerLink_Traceability_Matrix_Jira_Figma.md`).
- **CẤM tự chế tính năng ngoài phạm vi:** Không code màn hình Mobile (`farmx-mobile`), không code `1D` (Nhật ký/PHI/Dự báo), `1E` (Thu mua/Cân xe), `2A/2B` (FarmOps), Blockchain, RPA hay SAP.
- **KHÔNG** tự ý cài thêm thư viện UI (không MUI, Ant Design, Bootstrap...) và **KHÔNG** dùng Leaflet + GeoJSON toàn vùng cho bản đồ chính (bắt buộc dùng **MapLibre GL JS + MVT** đạt chuẩn 5.000 thửa `≤ 3 giây`).
- **KHÔNG** dùng `next/font/google` để tránh lỗi build offline; giữ font hệ thống (`font-sans`).

## 2. Phân quyền UI & Bất biến Nghiệp vụ (Bắt buộc)
- Auth state lấy duy nhất từ `GET /auth/me` (lưu qua React Query / `useAuth()`).
- **6 vai trò hợp lệ:** `COMPANY_ADMIN`, `FIELD_OFFICER`, `COOP_MANAGER`, `CONTRACT_OFFICER`, `WAREHOUSE_KEEPER`, `GROWER`.
- **KHÔNG** viết `if (user.role === '...')` rải rác trong component; bắt buộc dùng `<ProtectedRoute>` và `<Can perm="...">`.
- Không tự lọc dữ liệu bảo mật ở FE — luôn gửi request qua `apiClient` để BE lọc theo Geographic Data Scope (`Company/Region/Coop/Self`).
- Đọc kỹ `docs/architecture/web-maplibre-mvt-guide.md` và `docs/architecture/coop-portal-and-proxy-entry.md` trước khi code bản đồ hoặc Portal HTX.

## 3. Quy ước Code, Jira & PR
- **1 Subtask `SCRUM-xxxx` = 1 PR nhỏ (`≤ 500 dòng`):** Tuân thủ `docs/GrowerLink_Jira_Agent_Rules.md` (chỉ làm ticket có label `GrowerLink`, cấm đụng `[ARCHIVE]`).
- Mọi form đều validate bằng `zod` + hiển thị lỗi tiếng Việt rõ ràng; giao diện doanh nghiệp gọn, nhanh (trắng/xanh/xám, không animation rườm rà).
- Trước khi mở PR vào `dev`: chạy `npm run build` pass 100%, tự viết 3 dòng giải thích luồng chạy trong PR, và cập nhật kết quả test thực tế vào `docs/validation.md`.

## 4. Chế độ Hỗ trợ AI (Bắt buộc — Socratic Gate & Happy-Path Only)
> **Mục tiêu:** Đảm bảo mọi thành viên đều hiểu rõ code mình viết và tự kiểm thử được edge case trước khi bảo vệ đồ án.
1. **Hỏi trước khi code (Socratic Gate):**
   - Nếu lập trình viên chỉ dán mã Jira (`SCRUM-xxxx`) hoặc yêu cầu *"code hết màn này"* mà chưa nêu luồng xử lý, AI **KHÔNG viết full code ngay**.
   - AI bắt buộc hỏi lại **2–3 câu ngắn**: *Gọi API endpoint nào? Vai trò nào trong 6 vai trò GrowerLink được thấy nút nào? Trạng thái dữ liệu rỗng/lỗi hiển thị ra sao?* Chỉ viết tiếp sau khi lập trình viên trả lời.
2. **Chỉ viết Happy-Path (Mức B):**
   - Khi sinh code, AI chỉ viết **luồng chạy chính (happy-path)** tối giản.
   - **KHÔNG** tự động thêm sẵn toàn bộ xử lý edge case (spam click, mất mạng, đổi quyền đột ngột, lỗi biên từ server) — để lập trình viên bắt buộc tự test trên trình duyệt và bổ sung trước khi mở PR.
3. **Giải thích ngắn gọn:** Sau mỗi component/hook được viết, tóm tắt 2–3 dòng state & luồng dữ liệu để người code hiểu rõ trước khi commit.
