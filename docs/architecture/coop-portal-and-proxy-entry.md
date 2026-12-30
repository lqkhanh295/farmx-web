# Portal Hợp tác xã, Nhập hộ Xã viên & Phân bổ Lô QR

[Mục lục Docs](../README.md) · [Bản đồ MapLibre MVT](web-maplibre-mvt-guide.md)

## 1. Bất biến nghiệp vụ (Package 1C)
- **Phạm vi dữ liệu cứng (`COOP` Scope):** Tài khoản `COOP_MANAGER` chỉ thấy xã viên, thửa đất, hợp đồng và lô vật tư thuộc `coop_id` của mình; mọi nút thao tác ngoài phạm vi HTX phải bị ẩn ở UI và chặn `403` ở API.
- **Chế độ Nhập hộ Xã viên không có Smartphone (`H-03` · `GL-1C-03`):**
  - Hiển thị banner cảnh báo rõ màu cam: *"Đang thao tác thay mặt xã viên (entered_on_behalf_by)"*.
  - Bắt buộc đính kèm ảnh giấy ủy quyền / phiếu ký nhận giấy trước khi bấm lưu hồ sơ hoặc xác nhận bàn giao vật tư hộ nông hộ.
- **Chuỗi QR tại HTX (`H-05`, `H-06`):**
  - **Nhận từ Kho (`WAREHOUSE_TO_COOP`):** Quét hoặc nhập mã QR `FXL1:...`, đối chiếu số lượng nhận thực tế, bấm Xác nhận.
  - **Phân bổ cho Xã viên (`COOP_TO_GROWER`):** Chọn hợp đồng `ACTIVE` của xã viên, nhập số lượng phân bổ (UI chặn ngay nếu vượt tồn còn lại của lô).

## 2. Tiêu chuẩn kiểm thử Frontend
- Đăng nhập tài khoản HTX A, thử truy cập URL chi tiết xã viên thuộc HTX B → hiển thị màn hình `403 Không có quyền`.
- Tạo nông hộ ở chế độ Nhập hộ mà chưa đính kèm ảnh ủy quyền → nút Lưu bị khóa kèm thông báo rõ ràng.
