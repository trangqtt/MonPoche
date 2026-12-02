# Thiết kế giao diện Dán: sáu màn chưa có trong mockup

HTML tĩnh, CSS thuần, không JavaScript, không tài nguyên ngoài. Bề ngang 390 điểm, một cột ở giữa trên màn hình rộng. Mỗi trạng thái là một `<section data-state="…">` xếp dọc trong cùng file. Mở file trực tiếp bằng trình duyệt để xem.

- `tokens.css`: biến màu (bảy giá trị đúng như `styles.css` ở gốc), `--warning`, `--warning-bg`, `--danger`, `--highlight`, `--radius`, `--space-1` tới `--space-6` (lưới 4/8), cùng các class component dùng chung. Frontend Dev chép file này vào `apps/web` ở lát 1.
- `screens/`: sáu màn. Năm màn của app nối `../tokens.css`; `trang-nghia-vu.html` nhúng CSS riêng vì máy chủ trả về một file duy nhất (AD-10).
- Kiểm tra: `pnpm check:design` (hoặc `node docs/design/check-screens.mjs`).

## Vai trò từng người (một vai trò duy nhất, mọi màn theo đúng bảng này)

| Trip | Người | Vai trò |
|---|---|---|
| Đà Lạt 3 ngày | Nam | Chủ trip, có app |
| Đà Lạt 3 ngày | An, Linh, Minh | Thành viên có app (không ai chỉ có tên) |
| Cần Thơ cuối tuần (trip ví dụ riêng) | Nam, An | Có app; Nam là chủ trip |
| Cần Thơ cuối tuần | Hạnh | Chỉ có tên, dùng link web |
| Vũng Tàu 1 ngày (trip ví dụ riêng) | Nam | Chủ trip, thành viên có app duy nhất |
| Vũng Tàu 1 ngày | Hạnh | Chỉ có tên; Nam tự xác nhận khoản trả cho Hạnh |

Nhãn "xác nhận thay" (FR-F05-28a) chỉ hiện khi người nhận chỉ có tên; ví dụ nằm ở trip Cần Thơ. Trang web nghĩa vụ luôn dùng người chỉ tên (Hạnh).

## Đối chiếu màn, yêu cầu, trạng thái

| Màn | FR / mục SRS | `data-state` |
|---|---|---|
| `chuyen-di.html` | FR-F05-16, 19, 33b; SRS 2.8 (điều hướng) | `co-trip`, `chua-co-trip` |
| `toi.html` | FR-F05-26a, 26e; PV-05 | `chua-co-tai-khoan-nhan-tien`, `da-co-tai-khoan-nhan-tien`, `xem-lai-truoc-khi-luu` |
| `dang-kiem-tra.html` | FR-F05-12, 23, 24 (a, b, c, g) | `thanh-vien-vong-1`, `chu-trip-co-bao-thieu`, `chu-trip-vong-3` |
| `bao-thieu.html` | FR-F05-24e, 24f | `form-trong`, `form-da-dien`, `chu-trip-xu-ly`, `nguoi-bao-thay-ket-qua` |
| `ket-toan.html` | FR-F05-13, 14, 22, 25, 26b, 26c, 26e, 28a, 28d, 28f | `nguoi-tra`, `nguoi-nhan`, `chua-co-tai-khoan`, `da-quyet-toan` |
| `trang-nghia-vu.html` | FR-F05-27 (a tới i), 28f | `phai-tra`, `duoc-nhan`, `da-tra`, `tu-xac-nhan`, `link-het-han` |

## Component dùng lại (SRS 3.1.1) theo màn

| Màn | Component |
|---|---|
| `chuyen-di.html` | Primary/Secondary button, Status badge, thẻ tổng tiền, Person avatar, icon hộp thông báo kèm số đếm, thanh dưới |
| `toi.html` | Primary/Secondary/danger button, ô nhập, Status badge, Bottom sheet (xem lại trước khi lưu), Confirmation banner, thanh dưới |
| `dang-kiem-tra.html` | Status badge, chip (vòng, thời gian còn lại), Expense card, Person avatar, Dark action (Mở lại sớm), banner, thanh dưới |
| `bao-thieu.html` | ô nhập, nút bị vô hiệu, Status badge, banner, Person avatar, thanh dưới |
| `ket-toan.html` | thẻ tổng tiền, bảng số dư, Status badge, nhãn xác nhận, thanh tiến độ, VietQR giữ chỗ (SVG nội tuyến), banner, thanh dưới |
| `trang-nghia-vu.html` | thẻ, Status badge, nhãn tự xác nhận, VietQR giữ chỗ (SVG nội tuyến), banner (bản sao tối giản của token, không nối file ngoài) |

## Quyết định thiết kế khi nguồn im lặng

- Thanh dưới chỉ có **Chuyến đi**, **+**, **Tôi**, dính đáy khung; mục hiện tại tô xanh và có `aria-current`.
- Trạng thái luôn có chữ trong huy hiệu; chấm đặc/rỗng chỉ là phụ.
- Trang nghĩa vụ dùng người chỉ tên Hạnh ở trip Cần Thơ cuối tuần (và Vũng Tàu 1 ngày cho "tự xác nhận"), vì cả bốn người của Đà Lạt đều có app.
- Số tài khoản trên **Tôi** hiện che bốn số cuối; chỉ màn xem lại và màn chuyển khoản hiện đủ.
- Câu chữ riêng tư trên **Tôi** kèm dòng ghi là bản nháp chưa qua rà soát pháp lý.
- Chưa dựng được ảnh mockup PDF trong môi trường này (thiếu `pdftoppm`), nên giọng thiết kế bám SRS 3.1.1 và bộ màu `styles.css`.
