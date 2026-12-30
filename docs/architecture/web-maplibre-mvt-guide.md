# Bản đồ MapLibre GL JS & Vector Tiles MVT (5.000 thửa ≤ 3 giây)

[Mục lục Docs](../README.md) · [Nhật ký kiểm thử](../validation.md)

## 1. Nguyên tắc bắt buộc (NFR Efficiency & Functionality)
- **Cấm dùng GeoJSON tải toàn bộ 5.000 polygon** trên màn hình Bản đồ Vùng trồng (`W-08`). Bắt buộc dùng **MapLibre GL JS** đọc nguồn Vector Tiles nhị phân (`type: "vector"`, URL `/api/v1/spatial/tiles/{z}/{x}/{y}.mvt`).
- **Tô màu theo trạng thái chồng lấn (`overlap_status`):**
  - `CLEAR` → Xanh lá (`#15803d`, opacity `0.25`, viền `1.5px`).
  - `OVERLAP_BLOCKED` → Đỏ (`#dc2626`, opacity `0.35`, viền `2px`).
  - `EXCEPTION_APPROVED` → Vàng cam (`#b45309`, opacity `0.30`).
- **Công cụ vẽ Polygon (`1B-04` / `W-08`):**
  - Tính diện tích ước tính real-time (ha) bằng `@turf/area` ngay khi người dùng kéo đỉnh.
  - Khi Backend trả lỗi `422` (chồng lấn > `2.0%`), tự động vẽ lớp GeoJSON vùng giao cắt màu đỏ rực và mở nút dẫn sang luồng **Gửi duyệt ngoại lệ (`W-09`)** hoặc **Cắt ranh giới (Snap)**.
- **UX doanh nghiệp (theo mentor FIS):** Giao diện sáng, rõ ràng (trắng/xanh/xám), không animation rườm rà làm chậm thao tác trên máy văn phòng.

## 2. Tiêu chuẩn kiểm thử Frontend
- Mở Chrome DevTools (Network + Performance) trên tập 5.000 thửa: thời gian từ mở trang đến render xong toàn bộ tile hiển thị **≤ 3.0 giây**, không giật khi zoom/pan.
- Click bất kỳ thửa đất nào hiện đúng `plot_code`, `measured_area_ha`, `overlap_status` và link sang Hồ sơ 360° nông hộ.
