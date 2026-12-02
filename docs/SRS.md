# Dán (Mon-poche) — Đặc tả yêu cầu phần mềm (SRS)

| Mục | Giá trị |
|---|---|
| Phiên bản | 0.8 (PM duyệt khởi động bản đầu; chưa duyệt phát hành; đã sửa theo phát hiện của tài liệu thiết kế; các flow khác còn là bản nháp) |
| Ngày | 2026-11-14 |
| Chuẩn tham chiếu | IEEE Std 830-1998 |
| Phạm vi | Toàn bộ 8 flow F01–F08 |
| Trạng thái sản phẩm | Ý tưởng sản phẩm và prototype HTML; chưa có ứng dụng thật |
| Trạng thái duyệt | **PO duyệt phạm vi và yêu cầu của bản đầu, có điều kiện.** Rà soát kỹ thuật trên giấy đã xong (phụ lục 5.5): khả thi, có 6 chỗ đã sửa câu chữ. Điều kiện còn lại: đội kỹ thuật đo thử để xác nhận các ngưỡng NFR; pháp lý rà soát OI-40 và OI-45. OI-05 phần AI và OI-17 thuộc bản sau |
| Phạm vi bản đầu | Chia nợ trước: F02 tối thiểu rồi F05 (mục 2.8) |
| Quyết định của PM (2026-11-14) | **Duyệt khởi động** thiết kế chi tiết và dựng thử bản đầu. **Chưa duyệt phát hành** cho tới khi qua ba cổng ở mục 2.11 |

**Thay đổi ở 0.2:** thêm mục tiêu và chỉ số (1.6), persona và user story (2.3),
phần ngoài phạm vi (2.7), phụ thuộc và ưu tiên (2.8), thành phần phía máy chủ
mà yêu cầu kéo theo (2.9), tiêu chí chấp nhận cho từng flow, phân loại vấn đề
mở (4.1), danh sách đề xuất chờ duyệt (4.2); sửa ERD; tách FR gộp; thêm OI-34
tới OI-42.

**Thay đổi ở 0.3:** chốt phạm vi bản đầu (OI-31), xác nhận trả nợ hai bước
(OI-16), trip chỉ xem khi kiểm tra và báo thiếu chặn kết thúc (OI-14), làm tròn
phần chia (OI-15).

**Thay đổi ở 0.4:** chốt định danh (OI-01), phạm vi riêng tư (OI-27), quy chi cá
nhân (OI-24) ở mục 2.10; thêm FR-F05-26 tới 29 vá các lỗ hổng người chỉ tên, tài
khoản nhận tiền và link web; PO duyệt MoSCoW bản đầu và toàn bộ mục 4.2; điền
mục tiêu khởi điểm cho chỉ số ở mục 1.6.

**Nguồn của các quyết định ở 0.4:** PO giao tài liệu này tự chốt OI-01, OI-27,
OI-24 và tự điền mục tiêu chỉ số (2026-11-14). Nội dung cụ thể do người soạn
đề ra, chưa qua kỹ thuật, thiết kế hay pháp lý. PO cần đọc lại mục 1.6 và 2.10.

**Thay đổi ở 0.5:** giới hạn 3 vòng kiểm tra để không ai chặn chốt trip vô hạn
(FR-F05-24e tới 24g); người trả không được xác nhận thay cho khoản của chính
mình (FR-F05-28a, 28f); ghi khoản trip khi mất mạng (FR-F05-30); gắn người chỉ
tên vào tài khoản (FR-F05-31); tiêu chí chấp nhận cho riêng tư (AC-PRI-01 tới
04); NFR đo được của bản đầu; phụ lục 5.4 tóm tắt riêng bản đầu. Các quyết định
này cũng do người soạn đề ra theo uỷ quyền của PO ngày 2026-11-14.

**Thay đổi ở 0.6:** rà soát kỹ thuật mục 2.10 và NFR bản đầu (phụ lục 5.5). Sửa
PV-04, PV-05, AC-PRI-04, NFR-PERF-03, NFR-PERF-04, FR-F05-13. Thêm ID-08 tới 10,
PV-09, PV-10, FR-F05-26e, 26f, 27g tới 27i, FR-F05-32 (đề xuất), NFR-PERF-06,
NFR-REL-04 tới 06, NFR-AVAIL-02, OI-43 tới 46.

**Thay đổi ở 0.7:** quyết định của PM ở mục 2.11 (duyệt khởi động, ba cổng trước
khi phát hành); PM duyệt các con số của bản 0.6; chốt OI-44 bằng mã mời nhập
tay (FR-F05-33). Vai PM do người soạn đảm nhận theo yêu cầu ngày 2026-11-14; các
mốc ngày ở mục 2.11 chưa được đội kỹ thuật hay pháp lý xác nhận.

**Thay đổi ở 0.8:** sửa bốn lỗ hổng do `docs/SAD.md` phát hiện, theo đề xuất ở
đó và được PO đồng ý ngày 2026-11-14. Vòng 3 không còn là đường cụt: chủ trip bổ
sung khoản tại chỗ (FR-F05-24g, 23b). Báo thiếu gom đủ 24 giờ thay vì mở lại
ngay (FR-F05-24c, 24d). Người nhận phủ nhận hoặc im lặng (FR-F05-22f, 22g). Bản
đầu không có khoản cá nhân thuần (mục 2.8, AC-F05-19). Thêm AC-F05-31 tới 34.
Các con số "3 ngày" và "7 ngày" ở FR-F05-22g là lựa chọn của người soạn.

---

## 1. Giới thiệu

### 1.1 Mục đích

Tài liệu này mô tả yêu cầu phần mềm của Dán, ứng dụng ghi chi tiêu dạng nhật ký
sticker. Người đọc dùng tài liệu để hiểu hệ thống làm gì, ai dùng, dữ liệu nào
tồn tại và giao diện tuân theo design system nào. Tài liệu chưa phải bản giao
việc cho lập trình: nó không chọn công nghệ, cơ sở dữ liệu hay kiến trúc backend.

### 1.2 Phạm vi sản phẩm

Dán giúp người dùng:

- Ghi chi tiêu nhanh bằng câu tự nhiên, giọng nói hoặc ảnh.
- Xem lại chi tiêu trên lịch, timeline và trang nhật ký có sticker.
- Đặt ngân sách, theo dõi khoản định kỳ, xem thống kê và insight có giải thích.
- Quản lý tiền nhóm theo ba mô hình tách biệt: chuyến đi (chia sau), quỹ (góp
  trước) và ví chung (cùng ghi, không tính nợ).
- Xem và chia sẻ recap với quyền kiểm soát thông tin công khai.

Dán **không** giữ tiền, không thực hiện chuyển khoản, không phải dịch vụ ngân
hàng, cổng thanh toán hay công cụ tư vấn đầu tư. Mọi giao dịch tiền thật diễn ra
ngoài ứng dụng; Dán chỉ ghi nhận, nhắc và cung cấp thông tin chuyển khoản (VietQR).

### 1.3 Định nghĩa và từ viết tắt

| Thuật ngữ | Nghĩa |
|---|---|
| Khoản chi (Expense) | Một lần tiêu tiền đã được người dùng xác nhận lưu |
| Sổ | Nhật ký chi tiêu cá nhân: lịch, timeline, trang ngày |
| Composer | Bảng nhập khoản chi mở từ nút **+** |
| Sticker | Hình cắt nền từ ảnh món/đồ vật, đại diện cho một khoản chi trên trang ngày |
| Ví (Wallet) | Nơi khoản chi thuộc về; có ví cá nhân và ví chung |
| Cách thanh toán | Tiền mặt, thẻ, chuyển khoản...; là trường riêng, không thay cho ví |
| Trip / Chuyến đi | Nhóm chi tiêu "chia sau": mỗi người tự trả, cuối cùng kết toán chênh lệch |
| Quỹ (Fund) | Nhóm "góp trước": thành viên chuyển tiền cho thủ quỹ, chi từ quỹ |
| Ví chung | Sổ chi tiêu dùng chung; không thu tiền trước, không tự tính nợ |
| Thủ quỹ | Người nhận tiền góp vào tài khoản ngân hàng của mình và xác nhận khoản góp |
| Người chỉ tên | Thành viên trip không cài app, chỉ được thêm bằng tên |
| Phần chia (Allocation) | Số tiền một thành viên phải chịu trong một khoản chi nhóm |
| Số dư ròng | `tổng đã trả − tổng phần chia` của một thành viên trong trip |
| Kết toán / Quyết toán | Tính ai trả ai bao nhiêu (trip) hoặc hoàn ứng, hoàn dư (quỹ) |
| Ứng trước | Thành viên trả hộ một khoản của quỹ; quỹ nợ lại người đó |
| Recap | Bản tổng kết tuần/tháng/năm/trip/quỹ dạng story, chia sẻ được |
| Hỏi Dán | Chức năng hỏi đáp về sổ chi tiêu bằng AI |
| Lượt AI | Đơn vị hạn mức cho xử lý AI tính lượt (ảnh, câu phức tạp, câu hỏi) |
| Xử lý trên máy | Phân tích không gửi dữ liệu ra ngoài thiết bị và không tốn lượt AI |
| Pro | Gói trả phí mở rộng giới hạn của gói Free |
| VietQR | Mã QR chuyển khoản ngân hàng Việt Nam |
| Ticket / Event | Thuật ngữ trong `plan.md`. Ticket = một khoản chi có phần chia; Event = nhóm ticket. Trong tài liệu này: Event ứng với Trip, ticket lẻ ứng với "chia một khoản không tạo trip" |
| TBD | Chưa quyết định; xem mục 4 |

Viết tắt: **FR** yêu cầu chức năng; **NFR** yêu cầu phi chức năng; **UC** use
case; **BR** quy tắc nghiệp vụ; **OI** vấn đề còn mở.

### 1.4 Tài liệu tham chiếu

| Tài liệu | Nội dung |
|---|---|
| `Dán — UI mockup.pdf` | 79 trang mockup; nguồn gốc của mọi hành vi |
| `DESIGN.md` | Đặc tả sản phẩm và UI rút ra từ mockup |
| `FLOWS.md` | 8 luồng trải nghiệm F01–F08 |
| `PRODUCT-DESIGN.md` | Tóm tắt thiết kế sản phẩm |
| `plan.md` | Ghi chú về ticket/event và ví dụ tính số dư |
| `index.html`, `app.js`, `styles.css` | Prototype HTML minh hoạ 8 flow |

### 1.5 Quy ước

- Mã yêu cầu: `FR-Fxx-nn` (chức năng theo flow), `FR-PRO-nn` (gói), `NFR-xxx-nn`,
  `BR-nn`, `UC-nn`, `OI-nn`.
- `(tr. N)` là số trang trong PDF mockup.
- **[TBD → OI-nn]** nghĩa là yêu cầu phụ thuộc một vấn đề chưa chốt.
- **[Đề xuất]** là khuyến nghị của tài liệu nguồn, chưa phải hành vi có trong
  mockup. Các đề xuất tính tới bản 0.3 đã được PO duyệt ngày 2026-11-14 và
  nhãn đã được gỡ; danh sách ở mục 4.2. Nhãn này chỉ còn dùng cho đề xuất mới.
- `AC-Fxx-nn` là tiêu chí chấp nhận, viết theo dạng "Cho… Khi… Thì…".
- Mức ưu tiên vấn đề mở: **P0** chặn cả flow hoặc chặn duyệt; **P1** chặn một
  nhánh; **P2** không chặn luồng chính.
- "Phải" là bắt buộc; "nên" là khuyến nghị.
- Số tiền, tên người, ngày trong mockup chỉ là minh hoạ.
- Sơ đồ viết bằng Mermaid. Mermaid không có ký hiệu use case UML gốc, nên use
  case được vẽ bằng flowchart: hộp chữ nhật là tác nhân, hình bầu là use case.
- Sequence diagram mô tả vai trò logic (ví dụ "Kho sổ", "Dịch vụ AI"), không
  phải thành phần công nghệ đã chọn.

### 1.6 Mục tiêu kinh doanh và chỉ số thành công

Tài liệu nguồn không nêu mục tiêu kinh doanh hay chỉ số nào. Các con số dưới
đây là **mục tiêu khởi điểm**: chưa có dữ liệu nền, chưa có nghiên cứu thị
trường đứng sau. Chúng là giả thuyết để đo, không phải cam kết. Phải xem lại
sau 4 tuần có dữ liệu thật của bản đầu.

**Chỉ số của bản đầu (F02 tối thiểu + F05):**

| Mục tiêu sản phẩm | Chỉ số | Mục tiêu khởi điểm |
|---|---|---|
| Kết toán nhóm không rối | Tỷ lệ trip đã khoá đi tới **Đã quyết toán** trong 14 ngày | ≥ 60% |
| Kết toán nhóm không rối | Thời gian trung vị từ lúc trip khoá tới khi mọi khoản nợ **Đã trả** | ≤ 7 ngày |
| Kết toán nhóm không rối | Tỷ lệ trip phải gửi kiểm tra lại vì có báo thiếu | ≤ 20% |
| Ghi nhanh, ít công sức | Thời gian trung vị từ nhấn **+** tới lưu một khoản trip bằng chữ | ≤ 20 giây |
| Ghi nhanh, ít công sức | Tỷ lệ khoản phải sửa trước khi lưu | ≤ 25% |
| Lan truyền qua lời mời | Tỷ lệ link mời dẫn tới một thành viên có app tham gia | ≥ 30% |
| Lan truyền qua lời mời | Số thành viên trung bình mỗi trip (gồm cả người chỉ tên) | ≥ 4 |
| Người dùng quay lại | Tỷ lệ chủ trip tạo trip thứ hai trong 60 ngày | ≥ 25% |

**Chỉ số của các bản sau:**

| Mục tiêu sản phẩm | Chỉ số | Mục tiêu khởi điểm |
|---|---|---|
| Ghi chi trước khi cấu hình (F01) | Tỷ lệ người mới lưu được khoản đầu tiên trong phiên đầu | ≥ 70% |
| Người dùng quay lại ghi hằng ngày (F02, F03) | Giữ chân ngày 7 / ngày 30 | ≥ 25% / ≥ 12% |
| Người dùng quay lại ghi hằng ngày | Số ngày có ghi mỗi tuần của người dùng hoạt động | ≥ 3 |
| Lan truyền qua chia sẻ (F04) | Tỷ lệ recap tuần được chia sẻ hoặc lưu ảnh | ≥ 10% |
| Doanh thu (Pro) | Free → dùng thử / dùng thử → trả phí | ≥ 5% / ≥ 40% |
| Doanh thu (Pro) | Chi phí AI so với doanh thu Pro | ≤ 20% |

---

## 2. Mô tả tổng quan

### 2.1 Bối cảnh sản phẩm

Dán là ứng dụng iPhone, ưu tiên tiếng Việt và VND. Dữ liệu cá nhân nằm trên máy
và iCloud của người dùng. Ứng dụng dựa vào hệ điều hành và một số dịch vụ ngoài.

```mermaid
flowchart LR
  U["Người dùng"]
  G["Người chỉ tên<br/>(không cài app)"]
  subgraph DAN["Hệ thống Dán"]
    APP["Ứng dụng Dán trên iPhone"]
    WEB["Trang web kết toán<br/>(chỉ xem)"]
  end
  IOS["iOS: camera, micro, thông báo,<br/>share sheet, widget, Live Activity"]
  ICLOUD["iCloud của người dùng"]
  AI["Dịch vụ AI tính lượt"]
  STORE["App Store"]
  SOCIAL["Zalo, Instagram, Threads"]
  BANK["Ứng dụng ngân hàng<br/>(ngoài Dán)"]
  SYNC["Kênh đồng bộ nhóm<br/>(TBD)"]

  U --- APP
  G --- WEB
  APP --- IOS
  APP --- ICLOUD
  APP --- AI
  APP --- STORE
  APP --- SOCIAL
  APP --- SYNC
  WEB --- SYNC
  U -. "chuyển khoản bằng VietQR" .-> BANK
  G -. "chuyển khoản bằng VietQR" .-> BANK
```

Mockup không thiết kế kênh đồng bộ nhóm hay mô hình tài khoản. Các quyết định ở
mức sản phẩm về định danh, nơi lưu dữ liệu và riêng tư nằm ở mục 2.10.

### 2.2 Chức năng chính

| Flow | Tên | Kết quả chính |
|---|---|---|
| F01 | Onboarding | Ghi khoản đầu tiên, thiết lập cơ bản, vào Sổ |
| F02 | Ghi chi tiêu | Xem trước, sửa và xác nhận khoản chi |
| F03 | Sổ & lịch | Tra cứu, chỉnh khoản chi và trang nhật ký |
| F04 | Recap & chia sẻ | Xem tổng kết, chọn thông tin công khai, chia sẻ |
| F05 | Chuyến đi & chia nợ | Ghi chi nhóm, phân bổ, kết toán, theo dõi trả nợ |
| F06 | Quỹ nhóm | Góp trước, ghi chi, hoàn ứng, quyết toán |
| F07 | Ví chung | Mời người cùng ghi chi, phân quyền, đồng bộ |
| F08 | Ngân sách & thống kê | Đặt hạn mức, hiểu chi tiêu, điều chỉnh kế hoạch |

Nâng cấp Pro là nhánh theo ngữ cảnh của các flow trên, không phải flow thứ 9.

Quan hệ giữa các flow:

- F01 dùng F02 để ghi lần đầu, sau đó vào F03.
- F02 lưu vào sổ cá nhân, trip, quỹ hoặc ví chung theo ngữ cảnh đã xác nhận.
- F03 và F08 cùng trỏ tới khoản gốc, không tạo bản sao để thống kê.
- F05 và F06 quyết toán xong mới mở recap nhóm trong F04.

### 2.3 Lớp người dùng (tác nhân)

| Tác nhân | Mô tả | Flow |
|---|---|---|
| Người dùng mới | Mở app lần đầu, chưa có dữ liệu | F01 |
| Người dùng cá nhân | Ghi và xem chi tiêu của mình; không cần đăng ký | F02, F03, F04, F08 |
| Chủ trip | Tạo trip, mời người, chốt trip | F05 |
| Thành viên trip (có app) | Ghi khoản, kiểm tra lần cuối, trả và xác nhận nợ | F05 |
| Người chỉ tên | Có phần chia, xem nghĩa vụ trả qua link web | F05 |
| Thủ quỹ | Nhận tiền góp, xác nhận, quyết toán quỹ | F06 |
| Thành viên quỹ | Góp tiền, ghi chi, ứng trước | F06 |
| Chủ ví chung | Sửa mọi khoản, đổi ngân sách, quản lý thành viên | F07 |
| Thành viên ví chung | Thêm/sửa khoản của mình, xem toàn ví | F07 |
| Người chỉ xem | Xem khoản và ngân sách ví chung, không thêm khoản | F07 |

Tác nhân hệ thống: iOS, iCloud, Dịch vụ AI, App Store, ứng dụng nhận chia sẻ
(Zalo, Instagram, Threads), bộ hẹn giờ (nhắc nợ, mở kỳ quỹ, khoản định kỳ, recap).

**Persona** (theo `PRODUCT-DESIGN.md` mục 2):

| Persona | Vấn đề | Giá trị Dán mang lại |
|---|---|---|
| Cá nhân | Ghi chi tốn công; khó thấy thói quen chi tiêu | Ghi bằng câu tự nhiên, nhật ký trực quan, ngân sách và insight |
| Nhóm bạn đi chơi | Mỗi người trả một khoản; trả lại nhau dễ rối | Chi chung, phần chia từng người, kết toán gộp |
| Thủ quỹ nhóm | Tiền góp, tiền chi và tiền ứng lẫn vào nhau | Xác nhận góp, số dư quỹ, quyết toán minh bạch |
| Cặp đôi, gia đình, bạn cùng phòng | Chi tiêu chung nằm rải rác | Sổ chung có vai trò; ví cá nhân vẫn riêng tư |

**User story theo flow** (rút từ mục tiêu của từng flow):

| Flow | User story |
|---|---|
| F01 | Là người mới, tôi muốn ghi thử một khoản ngay, để thấy giá trị trước khi phải cấu hình hay đăng ký |
| F02 | Là người ghi chi, tôi muốn nhập như nhắn tin và xem trước kết quả, để ghi nhanh mà không lưu sai |
| F03 | Là người dùng, tôi muốn xem lại ngày chi tiêu như trang nhật ký, để tìm và sửa khoản cũ dễ dàng |
| F04 | Là người dùng, tôi muốn tự chọn thông tin nào xuất hiện khi chia sẻ, để khoe recap mà không lộ số tiền |
| F05 | Là người đi chơi nhóm, tôi muốn biết ai nợ ai bao nhiêu sau chuyến đi, để trả một lần cho xong |
| F06 | Là thủ quỹ, tôi muốn tách bạch tiền góp, tiền chi và tiền ứng, để quyết toán không ai thắc mắc |
| F07 | Là thành viên gia đình, tôi muốn cùng ghi chi chung, mà người khác không thấy ví riêng của tôi |
| F08 | Là người muốn tiết kiệm, tôi muốn biết mình vượt mức ở đâu và vì sao, để tự điều chỉnh |

### 2.4 Môi trường vận hành

- iPhone chạy iOS; dùng iCloud, quyền iOS, share sheet, mua hàng App Store,
  widget và Live Activity.
- Trang web giới hạn cho người chỉ tên xem kết toán trip.
- Android và ứng dụng web đầy đủ nằm ngoài phạm vi.
- Phiên bản iOS tối thiểu của bản đầu: iOS 17 (NFR-ENV-01).

### 2.5 Ràng buộc thiết kế

- **C-01** Ghi chi cá nhân không yêu cầu đăng ký tài khoản. Tạo hoặc tham gia nhóm (trip, quỹ, ví chung) thì yêu cầu đăng nhập (mục 2.10).
- **C-02** Khoản chi chỉ vào sổ sau khi người dùng xác nhận.
- **C-03** Ba mô hình tiền nhóm không được ngầm hoạt động như nhau.
- **C-04** Dán không giữ tiền và không chuyển khoản thay người dùng.
- **C-05** Mua gói dùng xác nhận mua của hệ điều hành, không dùng form thanh toán riêng.
- **C-06** Phép tính tiền phải chính xác tuyệt đối, không dùng số thực dấu phẩy động.
- **C-07** Giao diện tiếng Việt là chính; tiền tệ mặc định VND theo cài đặt máy.
- **C-08** Tài liệu này không chọn công nghệ, không thiết kế backend và không
  bổ sung các màn còn thiếu. Tuy vậy nó phải nêu rõ yêu cầu nào kéo theo một
  thành phần phía máy chủ (mục 2.9), vì điều đó ảnh hưởng tới lời hứa riêng tư.

### 2.6 Giả định và phụ thuộc

- Người dùng có iPhone và tài khoản iCloud để lưu dữ liệu cá nhân.
- Tạo hoặc tham gia nhóm cần đăng nhập; mô hình định danh ở mục 2.10.
- Dịch vụ AI có sẵn khi có mạng; hành vi khi mất mạng chưa chốt (OI-05).
- Giá và quyền lợi gói trong mockup là ví dụ, chờ thiết lập trên App Store.
- Một số điều khiển trong mockup ("Mô phỏng", "Máy của Vy", "Xem như", bộ chọn
  kết quả mua) là điều khiển trình diễn prototype, không phải tính năng.

### 2.7 Ngoài phạm vi

**Đã xác định trong tài liệu nguồn:**

- Giữ tiền, chuyển khoản thay người dùng, cổng thanh toán, dịch vụ ngân hàng.
- Dữ liệu thị trường và tư vấn đầu tư.
- Ứng dụng Android; ứng dụng web đầy đủ.
- Quảng cáo trong sổ hoặc trong lúc ghi chi.

**Mockup không thiết kế; cần PO xác nhận là non-goal hay bổ sung sau (OI-38):**

- Ghi thu nhập.
- Khoản hoàn tiền, khoản bằng 0 hoặc âm.
- Số dư ví (ví trong mockup chỉ là nơi khoản chi thuộc về, không có số dư).
- Tính năng mục tiêu tiết kiệm (chỉ có một nút dẫn tới, chưa có màn).
- Chuyển tiền giữa các ví.

### 2.8 Phụ thuộc giữa các flow và ưu tiên

Phụ thuộc là thực tế rút từ flow. Mức ưu tiên và phạm vi bản đầu do PO quyết
(OI-31, OI-41).

| Flow | Cần có trước | Vấn đề P0 đang chặn | Ưu tiên |
|---|---|---|---|
| F05 | F02 | — | **Bản đầu** |
| F02 | — | OI-05 | **Bản đầu, phần tối thiểu** |
| F01 | F02 | — | Sau |
| F03 | F02 | — | Sau |
| F08 | F02, F03 | OI-05 | Sau |
| F04 | F03; F05/F06 cho recap nhóm | — | Sau |
| F06 | F02 | OI-17 | Sau |
| F07 | F02 | — | Sau |

**Đã chốt (PO, 2026-11-14) — OI-31:** bản đầu làm **chia nợ trước**, theo hướng
`plan.md`: F02 tối thiểu rồi F05. Thứ tự các flow còn lại chưa quyết.

**Đã chốt (PO, 2026-11-14) — OI-16:** trả nợ xác nhận hai bước (FR-F05-22).

**Đã chốt (PO, 2026-11-14) — OI-14:** trip chỉ xem từ lúc gửi kiểm tra
(FR-F05-23); có báo thiếu khoản thì chưa kết thúc trip được (FR-F05-24).

**Đã chốt (PO, 2026-11-14) — OI-15:** gộp phần chia lẻ, làm tròn một lần khi
kết toán, chủ trip chịu phần dư (FR-F05-25).

**Đã chốt (2026-11-14) — OI-01, OI-27, OI-24:** xem mục 2.10.

**Điều kiện còn lại của bản đầu:** kỹ thuật xác nhận mục 2.10 và NFR bản đầu;
pháp lý rà soát lời hứa riêng tư (OI-40). Không còn vấn đề mở nào chặn yêu cầu
của bản đầu.

**Phạm vi và MoSCoW của bản đầu** — PO duyệt ngày 2026-11-14 (OI-41):

| Mức | Yêu cầu | Nội dung |
|---|---|---|
| Must | FR-F02-01 – 05, 08, 09a, 09b, 21 | Composer nhập chữ, xem trước, sửa, xác nhận, hoàn tác, ngữ cảnh trip |
| Must | FR-F05-01 – 04 | Tạo trip; mời bằng link/QR; thêm người chỉ tên; link web kết toán |
| Must | FR-F05-06, 08, 09, 10 | Người trả; chia đều, một số người, theo tiền; số dư tạm |
| Must | FR-F05-11 – 16, 20, 22, 23, 24, 25 | Chốt trip, kết toán, VietQR, xác nhận trả hai bước, mục Nợ |
| Must | FR-F05-26 – 30 | Tài khoản nhận tiền; link web cá nhân; làm thay người chỉ tên; đăng nhập khi vào trip; ghi khi mất mạng |
| Must | FR-F05-32 | Sửa và xoá khoản trong trip đang mở |
| Should | FR-F05-33 | Mã mời nhập tay cho người chưa cài app |
| Should | FR-F05-31 | Gắn người chỉ tên vào tài khoản |
| Must | FR-F05-19 | Chia một khoản không tạo trip (ticket lẻ trong `plan.md`) |
| Should | FR-F05-17 | Tự nhắc nợ |
| Should | FR-F05-02 (Zalo), FR-F05-14 (Zalo) | Mời và chia sẻ qua Zalo |
| Should | FR-F02-06, 07 | Cảnh báo danh mục chưa chắc; ghi nhớ điều chỉnh |
| Could | FR-F05-01 (ngân sách trip, USD/THB) | Ngân sách nhóm; tiền tệ ngoài VND |
| Could | FR-F02-22 | Gợi ý khoản thường ghi |
| Won't (bản đầu) | FR-F05-07 | Chia theo món: cần quét hoá đơn |
| Won't (bản đầu) | FR-F05-05 (Live Activity), FR-F05-18 (recap) | Live Activity; recap trip thuộc F04 |
| Won't (bản đầu) | FR-F02-10 – 20 | Nhiều khoản bằng AI, giọng nói, ảnh, hoá đơn, PDF, câu hỏi |
| Won't (bản đầu) | FR-PRO-* | Gói Pro và giới hạn Free |

Hệ quả của bản đầu: không dùng dịch vụ AI; phần "mất mạng" của OI-05 đã đóng bằng FR-F05-30.
Bản đầu vẫn cần thành phần máy chủ cho lời mời, đồng bộ trip và link web (mục 2.9).

**Điều hướng của bản đầu:** thanh dưới chỉ có **Chuyến đi**, nút **+** và
**Tôi**. Tab **Sổ** và **Thống kê** chưa xuất hiện. **Tôi** ở bản đầu gồm đăng
nhập, tên hiển thị và tài khoản nhận tiền. Khoản chi của bản đầu chỉ xem được
bên trong trip hoặc mục **Nợ**.

**Bản đầu không có khoản cá nhân thuần.** Vì chưa có Sổ để xem lại, composer ở
bản đầu chỉ lưu khoản vào một trip đang mở hoặc vào "chia một khoản". Nhấn **+**
khi chưa chọn trip thì phải chọn một trong hai. C-01 (ghi chi cá nhân không cần
tài khoản) vẫn đúng cho sản phẩm, và có hiệu lực từ bản có Sổ.

### 2.9 Thành phần phía máy chủ mà yêu cầu kéo theo

Mục này không chọn công nghệ. Nó chỉ liệt kê những yêu cầu không thể thực hiện
nếu dữ liệu chỉ nằm trên máy và iCloud cá nhân của người dùng.

| Yêu cầu | Vì sao cần thành phần dùng chung |
|---|---|
| Link web kết toán cho người chỉ tên (FR-F05-04) | Người không cài app phải đọc được số phải trả, thông tin ngân hàng và VietQR |
| Lời mời bằng link/QR có hạn (FR-F05-02, FR-F07-02) | Phải kiểm tra hạn và trạng thái ở nơi cả hai bên truy cập được |
| Đồng bộ ví chung, trip, quỹ giữa nhiều người (F05–F07) | Dữ liệu nhóm phải tới thiết bị của người khác |
| Thông báo cho thành viên nhóm (FR-F05-12, FR-F07-12) | Sự kiện từ máy người này phải tới máy người kia |
| Bằng chứng góp quỹ (FR-F06-05) | Thủ quỹ phải xem được ảnh do thành viên gửi |
| Xác minh email sinh viên (FR-PRO-09) | Phải gửi mã 6 số qua email |
| Dịch vụ AI và hạn mức lượt (FR-PRO-01) | Xử lý ngoài máy; hạn mức cần chống gian lận |
| Tên người dùng Dán (FR-F07-02) | Tên phải duy nhất và tra cứu được |

**Hệ quả:** các lời hứa "dữ liệu ở trên máy và iCloud" và "tên thành viên quỹ,
số tài khoản không rời máy" trong mockup không thể đúng nguyên văn cho dữ liệu
nhóm. Mục 2.10 viết lại phạm vi của chúng.

### 2.10 Định danh, nơi lưu dữ liệu và quy chi (đã chốt)

Ba quyết định dưới đây đóng OI-01, OI-27 và OI-24. PO giao tài liệu tự chốt
ngày 2026-11-14; nội dung do người soạn đề ra và cần PO đọc lại. Chúng là quyết
định mức sản phẩm, không chọn công nghệ phía máy chủ.

**A. Định danh (OI-01)**

- **ID-01** Dùng cá nhân không cần tài khoản.
- **ID-02** Tạo hoặc tham gia trip, quỹ, ví chung thì phải đăng nhập. Phương thức đăng nhập là Sign in with Apple, vì ứng dụng chỉ có trên iPhone và phương thức này lộ ít dữ liệu nhất.
- **ID-03** Khi đăng nhập lần đầu, người dùng đặt tên hiển thị. Tên người dùng Dán (username, duy nhất) chỉ cần khi mời vào ví chung bằng username (F07) và chưa có ở bản đầu.
- **ID-04** Người chỉ tên không có tài khoản. Họ được nhận diện bằng tên do chủ trip đặt và truy cập qua một link web cá nhân (FR-F05-27).
- **ID-05** Người chỉ tên về sau cài app và đăng nhập thì chủ trip gắn được họ vào đúng thành viên chỉ tên đã có; phần chia và khoản nợ giữ nguyên.
- **ID-06** Đổi máy: dữ liệu cá nhân về qua iCloud; dữ liệu nhóm về sau khi đăng nhập lại. Luồng màn hình cụ thể vẫn thuộc OI-02.
- **ID-07** Chia một khoản không tạo trip (FR-F05-19): nếu gửi link cho người khác thì người tạo phải đăng nhập.
- **ID-08** Nếu máy không đăng nhập iCloud hoặc iCloud bị tắt cho Dán, dữ liệu cá nhân chỉ nằm trên máy. Ứng dụng phải nói rõ là chưa có bản sao lưu và không được chặn việc ghi chi.
- **ID-09** Xoá tài khoản Dán phải làm được ngay trong ứng dụng và phải thu hồi liên kết Sign in with Apple của tài khoản đó.
- **ID-10** Rủi ro đã chấp nhận: chỉ dùng Sign in with Apple thì tài khoản gắn với hệ Apple. Nếu sau này có Android hoặc web, phải bổ sung phương thức đăng nhập thứ hai và cách chuyển tài khoản.

**B. Nơi lưu dữ liệu và phạm vi riêng tư (OI-27)**

| Loại dữ liệu | Lưu ở đâu | Ai xem được |
|---|---|---|
| Khoản chi cá nhân, trang nhật ký, ngân sách, tuỳ chọn | Máy và iCloud của người dùng | Chỉ người dùng |
| Ảnh gốc và sticker của khoản cá nhân | Máy và iCloud của người dùng | Chỉ người dùng |
| Trip: khoản chi, phần chia, tên hiển thị thành viên, số dư, khoản nợ, trạng thái trả | Máy chủ Dán | Thành viên của trip đó |
| Tài khoản nhận tiền (ngân hàng, số tài khoản, tên chủ tài khoản) | Máy chủ Dán | Chỉ chủ tài khoản và những người đang nợ người đó trong cùng trip |
| Nội dung trên link web cá nhân | Máy chủ Dán | Người giữ link; chỉ thấy nghĩa vụ của chính mình |
| Dữ liệu gửi AI | Không lưu ở máy chủ Dán ngoài lịch sử hỏi đáp | Người dùng; mặc định chỉ số liệu tổng hợp |

- **PV-01** Lời hứa "ở trên máy và iCloud" chỉ áp dụng cho dữ liệu cá nhân, tức dữ liệu không thuộc nhóm nào.
- **PV-02** Lời hứa "không rời máy" trong mockup được thay bằng "không gửi cho AI" đối với ảnh sticker, tên thành viên và số tài khoản. Không được dùng cụm "không rời máy" cho dữ liệu nhóm.
- **PV-03** Trước khi người dùng tạo hoặc tham gia nhóm lần đầu, ứng dụng phải nói rõ dữ liệu nhóm được lưu trên máy chủ Dán và ai xem được.
- **PV-04** Dữ liệu nhóm và tài khoản nhận tiền phải được mã hoá khi truyền và khi lưu. Số tài khoản phải được mã hoá riêng ở mức trường. Đây không phải mã hoá đầu cuối: bên vận hành Dán về kỹ thuật vẫn truy cập được dữ liệu nhóm. Câu chữ công bố phải nói "chỉ thành viên xem được trong ứng dụng", không được nói "chỉ thành viên đọc được".
- **PV-05** Khi chủ tài khoản xoá tài khoản nhận tiền hoặc xoá tài khoản Dán, tài khoản nhận tiền phải biến mất khỏi hệ thống đang chạy ngay lập tức và khỏi bản sao lưu trong vòng 30 ngày. Dán không thu hồi được mã VietQR mà người khác đã lưu hoặc chụp lại; ứng dụng phải nói rõ điều này khi người dùng nhập tài khoản.
- **PV-06** Thành viên xoá tài khoản Dán thì trong các trip đã tham gia họ trở thành người chỉ tên với tên hiển thị cũ, để số dư của người khác không sai. Trip bị xoá khi chủ trip xoá nó.
- **PV-07** Dữ liệu nhóm không được dùng cho quảng cáo và không được gửi cho AI ở bản đầu.
- **PV-08** Mọi câu chữ về riêng tư hiển thị cho người dùng phải qua rà soát pháp lý trước khi phát hành (OI-40).
- **PV-09** Số liệu sử dụng và báo cáo lỗi được phép gửi về máy chủ để đo các chỉ số ở mục 1.6 và NFR-REL-03, với điều kiện không chứa tên khoản chi, số tiền, tên người, số tài khoản hay ảnh. Phạm vi và việc xin đồng ý: [TBD → OI-46].
- **PV-10** Mã thiết bị dùng cho thông báo đẩy chỉ được gửi về máy chủ sau khi người dùng đăng nhập để vào nhóm. Nhắc nhở cá nhân dùng thông báo cục bộ, không qua máy chủ.

**C. Quy chi cá nhân từ nhóm (OI-24)**

- **AT-01** Chi tiêu cá nhân của một người trong trip là **phần chia** của người đó, không phải số tiền người đó đã trả.
- **AT-02** Phần trả hộ người khác là khoản phải thu, không phải chi tiêu. Khoản chuyển kết toán không phải chi tiêu (BR-06).
- **AT-03** Khoản trip chỉ tồn tại một bản, nằm trong trip. Sổ và thống kê cá nhân, khi có, hiển thị phần chia như một mục liên kết tới khoản gốc, không tạo bản sao.
- **AT-04** Phần chia tính vào ngày của khoản chi. Chênh lệch do làm tròn lúc kết toán (FR-F05-25) được ghi vào ngày trip khoá.
- **AT-05** Chuyển một khoản cá nhân **Sang trip** thì khoản rời ví cá nhân; chi tiêu cá nhân của người đó đổi từ toàn bộ số tiền thành phần chia.
- **AT-06** Ví chung: khoản thuộc ví chung, tính vào tổng và ngân sách của ví chung. Thống kê cá nhân mặc định không gồm ví chung; người dùng bật được qua bộ lọc ví.
- **AT-07** Quỹ: khoản góp và khoản hoàn không phải chi tiêu (BR-07). Cách quy khoản chi của quỹ về từng thành viên chưa quyết; gộp vào OI-19 vì F06 chưa thuộc bản đầu.
- **AT-08** Ở bản đầu chưa có Sổ, nên AT-03 và AT-04 chưa hiển thị ở đâu; chúng ràng buộc mô hình dữ liệu ngay từ bản đầu.

### 2.11 Quyết định của PM cho bản đầu

Vai PM do người soạn tài liệu đảm nhận theo yêu cầu ngày 2026-11-14. Các mốc
ngày là mục tiêu của PM, chưa được đội kỹ thuật hay pháp lý xác nhận.

**Quyết định:**

- **PM-01** Duyệt khởi động: bắt đầu thiết kế chi tiết và dựng thử bản đầu theo phạm vi ở mục 2.8 và phụ lục 5.4. Yêu cầu của bản đầu không còn vấn đề mở nào mức P0 thuộc quyền PO.
- **PM-02** Chưa duyệt phát hành. Bản đầu chỉ được phát hành ra ngoài nhóm thử nội bộ sau khi qua cả ba cổng dưới đây.
- **PM-03** Duyệt các con số do rà soát kỹ thuật đề ra: 30 ngày xoá khỏi bản sao lưu (PV-05); giới hạn 50 thành viên và 2.000 khoản mỗi trip (NFR-PERF-06); mất tối đa 1 giờ dữ liệu và khôi phục trong 4 giờ (NFR-REL-05); trang web không quá 200 KB (NFR-PERF-04). Đội kỹ thuật được đề nghị đổi nếu phép đo cho thấy không đạt.
- **PM-04** Chốt OI-44 bằng mã mời nhập tay (FR-F05-33), để người chưa cài app không bị kẹt sau khi cài.
- **PM-05** Phạm vi bản đầu đóng băng từ ngày 2026-11-14. Yêu cầu mới vào bản đầu phải thay cho một yêu cầu Should hoặc Could đang có, không cộng thêm.
- **PM-06** Mọi việc về F01, F03, F04, F06, F07, F08 và gói Pro dừng ở mức tài liệu cho tới khi bản đầu qua cổng 1.

**Ba cổng trước khi phát hành:**

| Cổng | Điều kiện qua cổng | Vai trò chịu trách nhiệm | Mốc mục tiêu |
|---|---|---|---|
| 1. Kỹ thuật | Dựng thử đồng bộ trip và link web; đo NFR-PERF-01 tới 04 trên máy cũ nhất chạy iOS 17; kiểm tra tỷ lệ máy của người dùng mục tiêu chạy iOS 17 trở lên | Trưởng nhóm kỹ thuật | 2026-11-28 |
| 2. Pháp lý | Rà soát câu chữ riêng tư (OI-40); kết luận về giữ tên sau khi xoá tài khoản và nơi đặt máy chủ (OI-45); phạm vi số liệu sử dụng (OI-46) | Pháp lý | 2026-12-05 |
| 3. Chấp nhận | Toàn bộ AC-F05, AC-F02 thuộc bản đầu và AC-PRI đạt trên bản dựng thử | PO | Sau cổng 1 và 2 |

**Rủi ro PM theo dõi:**

| Rủi ro | Hệ quả | Cách xử lý |
|---|---|---|
| Pháp lý không cho giữ tên người đã xoá tài khoản | PV-06 phải đổi | Dùng phương án dự phòng "Thành viên đã rời" (phụ lục 5.5) |
| Phép đo không đạt NFR-PERF-03 | Trải nghiệm ghi chung chậm | Hạ ngưỡng có ghi nhận, không gỡ yêu cầu |
| Chưa có đội kỹ thuật và pháp lý thật nhận việc | Hai cổng đầu không có người chịu trách nhiệm | PO chỉ định người trước khi tính mốc ngày |
| Sơ đồ trong tài liệu sai cú pháp | Người đọc không xem được | Kiểm tra bằng `docs/diagrams.html` |

---

## 3. Yêu cầu cụ thể

### 3.1 Yêu cầu giao diện ngoài

#### 3.1.1 Giao diện người dùng — Design system

Tính cách: sổ tay giấy thân thiện, không phải bảng điều khiển ngân hàng. Nền
trung tính ấm, thẻ trắng bo tròn, sticker cắt nền và điểm nhấn xanh lá vừa phải.
Tổng tiền luôn nổi bật và dễ quét mắt.

**Điều hướng chính** (thanh dưới, 4 đích và nút thêm ở giữa):

| Nhãn | Mục đích | Nội dung chính |
|---|---|---|
| **Sổ** | Nhật ký chi tiêu cá nhân | Lịch, timeline, trang ngày, lối vào recap |
| **Chuyến đi** | Chi tiêu nhóm | Trip, quỹ, kết toán, nợ |
| **+** | Ghi chi toàn cục | Composer: chữ, giọng nói, camera, ngữ cảnh |
| **Thống kê** | Hiểu chi tiêu | Biểu đồ, insight, so sánh, Hỏi Dán |
| **Tôi** | Quản lý cá nhân | Ví, ngân sách, khoản định kỳ, riêng tư, Pro |

**Vai trò màu** (giá trị gần đúng theo mockup, chưa phải token chính thức):

| Vai trò | Màu | Dùng cho |
|---|---|---|
| Canvas | Trắng ngà ấm, khoảng `#F4F2ED` | Nền hầu hết màn hình |
| Surface | Trắng | Thẻ, ô nhập, bottom sheet |
| Primary | Xanh rừng dịu, khoảng `#377F60` | Hành động chính, lựa chọn, tiến độ, số dư dương |
| Primary tint | Xanh bạc hà nhạt | Chip đã chọn, bảng xác nhận, gợi ý |
| Ink | Gần đen, khoảng `#1E1E1B` | Tiêu đề, tổng tiền, thẻ tối |
| Muted | Xám ấm | Chữ phụ, đường kẻ, điều khiển không hoạt động |
| Highlight | Vàng bơ | Ghi giọng nói, chia sẻ recap, điểm nhấn vui |
| Warning | Hổ phách trên nền vàng nhạt | Ngưỡng ngân sách, nhận diện chưa chắc, quỹ thấp |
| Destructive | San hô/đỏ dịu | Xoá, quá hạn, vượt mức |
| Chart | Xanh lá, hổ phách, xanh dương, tím nhạt, san hô | Phân biệt danh mục, so sánh |

Ô lịch tạo heatmap xanh từ nhạt tới đậm theo mức chi. Ngày đang chọn có viền đậm.

**Chữ:** sans-serif bo tròn, hỗ trợ đủ tiếng Việt. Tiêu đề và số tiền đậm; chữ
giải thích nhỏ và nhạt hơn. Tổng tiền là phần tử mạnh nhất trong thẻ. Recap dùng
số cỡ lớn. Mockup không nêu tên font, cỡ chữ hay token khoảng cách.
Đã duyệt: dùng thang chữ tương thích hệ thống, lưới 4/8 điểm và chữ số
tabular ở nơi số tiền thẳng hàng.

**Component dùng lại:**

| Component | Đặc điểm |
|---|---|
| Primary button | Rộng hết chiều ngang, nền xanh, chữ trắng đậm, bo góc |
| Secondary button | Nền trắng/trung tính, viền nhẹ, chữ tối hoặc xanh |
| Dark action | Nền gần đen cho nhấn mạnh và một số hành động nâng cấp/nhóm |
| Chip | Viên bo tròn; trạng thái chọn có viền xanh hoặc nền bạc hà |
| Segmented control | Rãnh trung tính bo tròn, đoạn được chọn tương phản |
| Bottom sheet | Bo hai góc trên, tay kéo, nền mờ phía sau, nút neo dưới |
| Expense card | Sticker/icon, tên, danh mục/ngữ cảnh, số tiền nổi bật |
| Sticker | Hình cắt nền có viền trắng/bóng, chú thích tuỳ chọn |
| Person avatar | Vòng tròn pastel có chữ cái đầu; vai trò/trạng thái bên cạnh |
| Budget bar | Đã dùng/hạn mức, thanh tiến độ, câu cảnh báo |
| Status badge | Trạng thái dạng chữ: Đã góp, Chờ xác nhận, Chưa góp |
| Composer bar | Ô nhập câu tự nhiên với micro, camera, gửi |
| Confirmation banner | Kết quả đã lưu, phản hồi theo ngữ cảnh, hoàn tác |

Nền giấy chấm là nền đặc trưng của nhật ký; kẻ ô, kraft và trơn là lựa chọn
khác. Canvas mockup là 292,5 × 633 (tỷ lệ 390 × 844); đây là tham chiếu bố cục.

**Giọng phản hồi:** Lầy, Nghiêm túc hoặc Tắt.

#### 3.1.2 Giao diện phần cứng

Camera (chụp món, hoá đơn), micro (giữ để nói). Cả hai là tuỳ chọn; từ chối
quyền không được chặn ghi chi bằng chữ.

#### 3.1.3 Giao diện phần mềm

| Hệ thống ngoài | Vai trò |
|---|---|
| iOS | Quyền camera/micro/thông báo, share sheet (nhận ảnh và chia sẻ đi), widget màn hình chính/khoá, Live Activity |
| iCloud | Lưu dữ liệu cá nhân của người dùng |
| Dịch vụ AI | Tách hoá đơn, câu nhập phức tạp, Hỏi Dán, insight; tính lượt |
| App Store | Mua, dùng thử, khôi phục, quản lý gói |
| Zalo, Instagram, Threads | Đích chia sẻ recap, lời mời, nhắc nợ |
| Quảng cáo có thưởng | Xem khoảng 30 giây để thêm 3 lượt AI, tối đa 2 lần/ngày |

#### 3.1.4 Giao diện truyền thông

Link mời (trip: hết hạn sau 7 ngày), mã QR, link web kết toán, VietQR. Giao thức
đồng bộ nhóm: không quy định ở tài liệu này (C-08); nơi lưu dữ liệu nhóm ở mục 2.10.

---

### 3.2 Yêu cầu chức năng theo use case

#### 3.2.0 Sơ đồ use case tổng quát

```mermaid
flowchart LR
  NEW["Người dùng mới"]
  USR["Người dùng cá nhân"]
  TRIP["Chủ trip / Thành viên trip"]
  GUEST["Người chỉ tên"]
  FUND["Thủ quỹ / Thành viên quỹ"]
  SW["Chủ ví / Thành viên / Người chỉ xem"]

  subgraph DAN["Dán"]
    F01(["F01 Onboarding"])
    F02(["F02 Ghi chi tiêu"])
    F03(["F03 Sổ & lịch"])
    F04(["F04 Recap & chia sẻ"])
    F05(["F05 Chuyến đi & chia nợ"])
    F06(["F06 Quỹ nhóm"])
    F07(["F07 Ví chung"])
    F08(["F08 Ngân sách & thống kê"])
    PRO(["Nâng cấp Pro"])
  end

  NEW --- F01
  USR --- F02
  USR --- F03
  USR --- F04
  USR --- F08
  TRIP --- F05
  GUEST --- F05
  FUND --- F06
  SW --- F07

  F01 -. "include" .-> F02
  F05 -. "include" .-> F02
  F06 -. "include" .-> F02
  F07 -. "include" .-> F02
  F05 -. "sau kết toán" .-> F04
  F06 -. "sau quyết toán" .-> F04
  PRO -. "extend" .-> F02
  PRO -. "extend" .-> F07
  PRO -. "extend" .-> F08
```

---

#### 3.2.1 F01 — Onboarding (tr. 7–13)

**Mục tiêu:** người mới ghi được khoản chi trước khi cấu hình sâu.

```mermaid
flowchart LR
  A["Người dùng mới"]
  IOS["iOS"]
  subgraph S["F01 Onboarding"]
    U1(["UC-01 Ghi khoản đầu tiên"])
    U2(["UC-02 Thiết lập ban đầu"])
    U3(["UC-03 Khôi phục từ máy khác"])
    U4(["UC-04 Ghi chi bằng câu chữ"])
  end
  A --- U1
  A --- U2
  A --- U3
  U1 -. "include" .-> U4
  U2 --- IOS
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-01 | Ghi khoản đầu tiên | Mở app lần đầu | Khoản đầu tiên nằm trong Sổ, sticker hiện trên lịch tuần |
| UC-02 | Thiết lập ban đầu | Đã qua bước ghi hoặc bỏ qua | Giọng, mục tiêu, tiền tệ, giờ nhắc được lưu theo lựa chọn |
| UC-03 | Khôi phục từ máy khác | Chọn "Tôi đã dùng Dán trên máy khác" | TBD (OI-02) |

**Yêu cầu chức năng**

- **FR-F01-01** Màn chào phải có nút **Ghi khoản đầu tiên** và lối "Tôi đã dùng Dán trên máy khác" (tr. 7).
- **FR-F01-02** Màn thử ghi phải cho nhập câu tự nhiên, chụp ảnh hoặc dùng ảnh mẫu, và gợi ý ví dụ như `trà sữa 35k`, `cơm trưa 45k`, `grab 30k` (tr. 8).
- **FR-F01-03** Hệ thống phải hiển thị tên, số tiền, danh mục đã nhận diện và dùng bước xác nhận của F02 trước khi lưu (tr. 8, 14).
- **FR-F01-04** Sau khi lưu, hệ thống phải hiển thị sticker đầu tiên trên lịch tuần cùng thông tin khoản vừa ghi, có nút **Sửa** (tr. 10).
- **FR-F01-05** Người dùng phải chọn được giọng phản hồi **Lầy / Nghiêm túc / Tắt** và xem mẫu phản hồi tương ứng (tr. 10).
- **FR-F01-06** Người dùng phải chọn được một hoặc nhiều mục tiêu; hệ thống gợi ý recap tuần, ngân sách, chuyến đi hoặc ví chung theo mục tiêu (tr. 11).
- **FR-F01-07** Người dùng phải đổi được tiền tệ chính; mặc định VND theo máy (tr. 11).
- **FR-F01-08** Người dùng phải chọn được giờ nhắc 20:00, 21:00 hoặc 22:00 và bật/tắt riêng từng loại thông báo: nhắc ngày chưa ghi, cảnh báo ngân sách, recap (tr. 12).
- **FR-F01-09** Màn giải thích xử lý ảnh phải xuất hiện trước yêu cầu quyền camera, với hai lựa chọn **Cho phép camera** và **Để sau, dùng ảnh mẫu** (tr. 9).
- **FR-F01-10** Màn thử ghi và màn mục tiêu phải có **Bỏ qua**; màn nhắc nhở phải có **Để sau**. Điểm đến sau khi bỏ qua ghi lần đầu: [TBD → OI-03].
- **FR-F01-11** Khi vào Sổ, hệ thống phải hiển thị khoản đầu tiên, checklist làm quen (khoản đầu tiên, widget màn hình khoá, ghi 3 ngày liên tiếp) đóng được bằng **Đã hiểu** (tr. 13).
- **FR-F01-12** Camera và thông báo không được là điều kiện bắt buộc để ghi chi cá nhân.
- **FR-F01-13** Khi quyền bị từ chối, hệ thống giữ đường nhập chữ và không chặn vào Sổ. Trạng thái sau khi iOS từ chối quyền: [TBD → OI-04].
- **FR-F01-14** Quan hệ giữa "ghi 3 ngày liên tiếp" và điều kiện recap tuần "ít nhất 5 khoản": [TBD → OI-13].

**Tiêu chí chấp nhận**

- **AC-F01-01** Cho app mở lần đầu. Khi nhập `trà sữa 35k` và xác nhận. Thì Sổ có đúng một khoản 35.000đ và không màn nào yêu cầu đăng ký. (FR-F01-03, FR-F01-12)
- **AC-F01-02** Cho màn giải thích camera. Khi chọn **Để sau, dùng ảnh mẫu**. Thì iOS không hiện hộp xin quyền camera và luồng đi tiếp. (FR-F01-09)
- **AC-F01-03** Khi chọn **Bỏ qua** ở mục tiêu và **Để sau** ở nhắc nhở. Thì người dùng vào được Sổ và không loại thông báo nào được bật. (FR-F01-10)
- **AC-F01-04** Khi chọn 21:00 và chỉ bật "nhắc ngày chưa ghi". Thì chỉ loại thông báo đó được bật, vào 21:00. (FR-F01-08)
- **AC-F01-05** Khi nhấn **Đã hiểu**. Thì checklist đóng và khoản đầu tiên vẫn hiển thị. (FR-F01-11)

```mermaid
sequenceDiagram
  actor U as Người dùng mới
  participant APP as Ứng dụng Dán
  participant P as Bộ phân tích trên máy
  participant L as Kho sổ
  participant IOS as iOS

  U->>APP: Mở app lần đầu
  APP-->>U: Màn chào
  U->>APP: Chọn Ghi khoản đầu tiên
  U->>APP: Nhập "trà sữa 35k"
  APP->>P: Phân tích câu
  P-->>APP: Tên, số tiền, danh mục
  APP-->>U: Bản xem trước
  U->>APP: Xác nhận lưu
  APP->>L: Lưu khoản chi
  APP-->>U: Sticker trên lịch tuần
  U->>APP: Chọn giọng phản hồi
  U->>APP: Chọn mục tiêu và tiền tệ
  opt Bật nhắc nhở
    U->>APP: Chọn giờ nhắc
    APP->>IOS: Xin quyền thông báo
    IOS-->>APP: Kết quả cấp quyền
  end
  APP-->>U: Sổ có khoản đầu tiên và checklist
```

---

#### 3.2.2 F02 — Ghi chi tiêu (tr. 2, 14–21, 58, 72–77)

**Mục tiêu:** ghi nhanh nhưng người dùng kiểm soát dữ liệu trước khi lưu.

```mermaid
flowchart LR
  A["Người ghi chi"]
  AI["Dịch vụ AI"]
  IOS["iOS"]
  subgraph S["F02 Ghi chi tiêu"]
    U4(["UC-04 Ghi chi bằng câu chữ"])
    U5(["UC-05 Ghi nhiều khoản một câu"])
    U6(["UC-06 Ghi bằng giọng nói"])
    U7(["UC-07 Ghi bằng ảnh món/đồ vật"])
    U8(["UC-08 Quét hoá đơn"])
    U9(["UC-09 Nhập ảnh chuyển khoản hoặc PDF"])
    U10(["UC-10 Hỏi nhanh trong composer"])
    U11(["UC-11 Hoàn tác khoản vừa lưu"])
    UX(["Xác nhận bản xem trước"])
    U52(["UC-52 Nâng cấp Pro"])
  end
  A --- U4
  A --- U5
  A --- U6
  A --- U7
  A --- U8
  A --- U9
  A --- U10
  A --- U11
  U4 -. "include" .-> UX
  U5 -. "include" .-> UX
  U6 -. "include" .-> UX
  U7 -. "include" .-> UX
  U8 -. "include" .-> UX
  U52 -. "extend: tách món" .-> U8
  U5 --- AI
  U8 --- AI
  U9 --- IOS
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-04 | Ghi chi bằng câu chữ | Composer mở; có ví và ngày | Khoản đã xác nhận vào sổ; không tốn lượt AI với câu đơn giản |
| UC-05 | Ghi nhiều khoản một câu | Còn lượt AI | Mỗi khoản một thẻ; lưu các thẻ đã chọn |
| UC-06 | Ghi bằng giọng nói | Có quyền micro | Chữ chuyển trên máy, đi tiếp bước xác nhận |
| UC-07 | Ghi bằng ảnh món/đồ vật | Có quyền camera | Sticker tạo trên máy; phải có giá trước khi lưu |
| UC-08 | Quét hoá đơn | Có quyền camera | Lưu tổng hoá đơn; Pro tách theo món |
| UC-09 | Nhập ảnh chuyển khoản/PDF | Ảnh được chia sẻ từ iOS hoặc chọn PDF | TBD (OI-07) |
| UC-10 | Hỏi nhanh trong composer | Có dữ liệu sổ | Trả tổng và danh sách khoản; không tạo khoản chi |
| UC-11 | Hoàn tác | Vừa lưu khoản | Khoản và tổng liên quan được đảo lại |

**Yêu cầu chức năng**

- **FR-F02-01** Nút **+** phải mở composer hiển thị ví, ngày và tuỳ chọn trip (tr. 2, 14). Giữ **+** phải mở thẳng camera (tr. 17).
- **FR-F02-02** Hệ thống phải tách tên, số tiền, danh mục và ngày từ câu như `trà sữa 35k hôm qua`, `tiền nhà 4tr5` (tr. 14).
- **FR-F02-03** Câu đơn giản phải được xử lý trên máy và không tốn lượt AI (tr. 14).
- **FR-F02-04** Bản xem trước phải cho sửa tên, tiền, danh mục, ngày, ví, cách thanh toán, tag và ghi chú (tr. 2, 14–15).
- **FR-F02-05** Ví và cách thanh toán phải là hai trường riêng.
- **FR-F02-06** Khi chưa chắc danh mục, hệ thống phải cảnh báo và đưa các lựa chọn danh mục rõ ràng (tr. 15).
- **FR-F02-07** Hệ thống phải ghi nhớ điều chỉnh danh mục của người dùng cho lần sau; liên kết đã học phải sửa được (tr. 21).
- **FR-F02-08** Chỉ khoản được xác nhận mới vào sổ. Khi lưu, hệ thống phải cập nhật sticker, tổng ngày và ngân sách liên quan (tr. 2, 21).
- **FR-F02-09** Sau khi lưu, hệ thống phải hiển thị phản hồi tức thì (tr. 21), gồm:
  - **FR-F02-09a** Xác nhận nêu tên khoản và ngày.
  - **FR-F02-09b** Nút **Hoàn tác**.
  - **FR-F02-09c** Thông tin đã học về danh mục, có hành động sửa.
  - **FR-F02-09d** Mức dùng và số còn lại của ngân sách liên quan.
  - **FR-F02-09e** Phản hồi theo giọng đã chọn; không hiện khi giọng là **Tắt**.
  - **FR-F02-09f** Ô nhập sẵn sàng cho khoản tiếp theo.
- **FR-F02-10** Câu nhiều khoản (`cơm 40k, nước 15k hôm qua`) phải tạo các thẻ riêng chọn được, có điều khiển ngày/ví áp dụng chung và nút lưu ghi số khoản và tổng, ví dụ **Lưu 2 khoản · 55.000đ**. Xử lý này dùng 1 lượt AI và hiển thị lượt còn lại (tr. 15).
- **FR-F02-11** Giọng nói: giữ để nói, chữ hiện trực tiếp và chuyển trên máy, thả tay để nhập, vuốt trái để huỷ (tr. 16). "Thả tay để ghi" không được bỏ qua bước xác nhận khoản chi.
- **FR-F02-12** Ảnh món/đồ vật: hệ thống tách nền trên máy thành sticker, gợi ý loại ảnh và tên; cho **Tách lại** hoặc **Dùng ảnh gốc** (tr. 17–18).
- **FR-F02-13** Với ảnh món, số tiền bắt đầu ở `0đ`; nút lưu bị vô hiệu cho tới khi người dùng nhập hoặc chọn giá. Giá gợi ý từ ảnh không phải số tiền đã xác nhận (tr. 18).
- **FR-F02-14** Hoá đơn: hệ thống trích tổng, ngày giờ, VAT, cách thanh toán, danh mục để người dùng kiểm tra; có **Chụp lại** (tr. 19).
- **FR-F02-15** Gói Free vẫn phải lưu được tổng hoá đơn (tr. 19, 72).
- **FR-F02-16** Tách món (Pro): khi mua thành công, hệ thống quay lại đúng hoá đơn đang xử lý; người dùng sửa danh mục từng món rồi lưu gộp một khoản có chi tiết món, hoặc tách thành các khoản theo danh mục. Tổng các khoản tách phải bằng tổng hoá đơn (tr. 72–77).
- **FR-F02-17** Huỷ nâng cấp phải giữ bản nháp và đường lưu tổng không tách (tr. 72–77).
- **FR-F02-18** Hệ thống phải nhận ảnh chuyển khoản qua share sheet của iOS (tr. 20). Bước xác nhận riêng: [TBD → OI-07].
- **FR-F02-19** Camera có nút nhập PDF (tr. 17). Cách đọc và xử lý lỗi: [TBD → OI-07].
- **FR-F02-20** Câu hỏi như `hôm qua tiêu hết bao nhiêu?` phải trả tổng, danh sách khoản và liên kết mở ngày; không tạo khoản chi, không tốn lượt AI (tr. 58).
- **FR-F02-21** Ngữ cảnh nhóm: trip bổ sung người trả và cách chia (F05); quỹ bổ sung nguồn tiền (F06); ví chung giữ ví đang chọn cho tới khi người dùng đổi (F07).
- **FR-F02-22** Khoản thường ghi phải hiện thành gợi ý ghi lại một chạm (tr. 21).
- **FR-F02-23** Với câu mơ hồ như `cà phê tuần này`, hệ thống hiển thị ý định đã hiểu và yêu cầu hành động lưu rõ ràng trước khi tạo khoản chi. [TBD → OI-06]
- **FR-F02-24** Lỗi nhận diện, mất mạng, hết lượt AI: [TBD → OI-05]. Thời hạn hoàn tác và việc hoàn tác có xoá thông tin đã học: [TBD → OI-08].

**Tiêu chí chấp nhận**

- **AC-F02-01** Khi nhập `trà sữa 35k hôm qua`. Thì bản xem trước ghi tên "trà sữa", 35.000đ, ngày hôm qua, và số lượt AI không đổi. (FR-F02-02, FR-F02-03)
- **AC-F02-02** Khi nhập `cơm 40k, nước 15k hôm qua`. Thì có hai thẻ, nút ghi **Lưu 2 khoản · 55.000đ**, và số lượt AI giảm 1. (FR-F02-10)
- **AC-F02-03** Cho hai thẻ ở AC-F02-02. Khi bỏ chọn một thẻ rồi lưu. Thì chỉ thẻ còn chọn vào sổ.
- **AC-F02-04** Cho ảnh món có số tiền `0đ`. Thì nút lưu bị vô hiệu. Khi nhập giá. Thì lưu được. (FR-F02-13)
- **AC-F02-05** Cho người dùng Free quét hoá đơn. Thì lưu được tổng. Khi chọn tách món rồi huỷ nâng cấp. Thì bản nháp hoá đơn còn nguyên và vẫn lưu được tổng. (FR-F02-15, FR-F02-17)
- **AC-F02-06** Khi nhập `hôm qua tiêu hết bao nhiêu?`. Thì hệ thống trả tổng và danh sách; số khoản trong sổ và số lượt AI không đổi. (FR-F02-20)
- **AC-F02-07** Cho một khoản vừa lưu. Khi chọn **Hoàn tác**. Thì khoản biến mất; tổng ngày và mức dùng ngân sách trở về giá trị trước khi lưu. (FR-F02-09b)
- **AC-F02-08** Cho người dùng đã sửa danh mục của "trà sữa" khi lưu. Khi nhập lại "trà sữa". Thì danh mục gợi ý là danh mục đã sửa. (FR-F02-07)
- **AC-F02-09** Cho bản xem trước có ví A và cách thanh toán "thẻ". Khi đổi cách thanh toán. Thì ví không đổi. (FR-F02-05)

```mermaid
sequenceDiagram
  actor U as Người ghi chi
  participant APP as Composer
  participant P as Bộ phân tích trên máy
  participant AI as Dịch vụ AI
  participant L as Kho sổ
  participant B as Ngân sách

  U->>APP: Nhấn nút thêm
  APP-->>U: Composer với ví, ngày, trip tuỳ chọn
  U->>APP: Nhập câu
  APP->>P: Phân loại và phân tích
  alt Câu đơn giản
    P-->>APP: Tên, tiền, danh mục, ngày
  else Câu nhiều khoản hoặc phức tạp
    APP->>AI: Gửi câu, trừ 1 lượt AI
    AI-->>APP: Danh sách khoản
  else Câu hỏi về sổ
    P->>L: Truy vấn tổng theo ngày
    L-->>P: Tổng và danh sách khoản
    P-->>APP: Câu trả lời, không tạo khoản
  end
  APP-->>U: Bản xem trước sửa được
  opt Sửa trường chưa đúng
    U->>APP: Sửa danh mục hoặc trường khác
    APP->>P: Ghi nhớ điều chỉnh danh mục
  end
  U->>APP: Lưu vào sổ
  APP->>L: Lưu khoản đã xác nhận
  APP->>B: Cập nhật mức dùng
  B-->>APP: Mức dùng và còn lại
  APP-->>U: Xác nhận, Hoàn tác, gợi ý ghi tiếp
  opt Hoàn tác
    U->>APP: Chọn Hoàn tác
    APP->>L: Gỡ khoản vừa lưu
    APP->>B: Cập nhật lại mức dùng
  end
```

---

#### 3.2.3 F03 — Sổ & lịch (tr. 1, 3, 13, 22–26)

**Mục tiêu:** tìm lại khoản chi và xem ngày chi tiêu như một trang nhật ký.

```mermaid
flowchart LR
  A["Người dùng cá nhân"]
  subgraph S["F03 Sổ & lịch"]
    U12(["UC-12 Xem lịch và timeline"])
    U13(["UC-13 Xem trang ngày"])
    U14(["UC-14 Quản lý khoản chi"])
    U15(["UC-15 Lọc sổ"])
    U16(["UC-16 Chỉnh trang nhật ký"])
    U22(["UC-22 Ghi khoản trip và chia"])
  end
  A --- U12
  A --- U13
  A --- U14
  A --- U15
  A --- U16
  U14 -. "extend: Sang trip" .-> U22
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-12 | Xem lịch và timeline | Có khoản đã lưu | Thấy tổng tháng, ngân sách, tổng từng ngày |
| UC-13 | Xem trang ngày | Chọn một ngày | Thấy tiêu đề, sticker, danh sách khoản |
| UC-14 | Quản lý khoản chi | Mở một khoản | Sửa, nhân bản, chuyển sang trip hoặc xoá |
| UC-15 | Lọc sổ | — | Danh sách khớp bộ lọc |
| UC-16 | Chỉnh trang nhật ký | Mở trang ngày | Bố cục trang được lưu; không tạo giao dịch |

**Yêu cầu chức năng**

- **FR-F03-01** Tab **Sổ** phải hiển thị tiêu đề tháng/năm có điều khiển trước/sau, tổng chi hôm nay, tổng chi tháng và tình trạng ngân sách tháng (tr. 1, 22). Vuốt ngang để đổi tháng.
- **FR-F03-02** Lịch phải bắt đầu từ Thứ Hai (T2…CN), mỗi ô hiện tổng ngày, sticker nhỏ và độ đậm theo mức chi (tr. 22).
- **FR-F03-03** Chọn ngày phải hiện số khoản, tổng và nút **Mở trang ngày** (tr. 22–23).
- **FR-F03-04** Người dùng phải chuyển được giữa **Lịch** và **Timeline**. Timeline nhóm ngày theo tuần kèm tổng tuần; mở rộng một ngày hiện khoản theo giờ và liên kết tới trang ngày (tr. 23).
- **FR-F03-05** Trang ngày phải hiển thị ngày, số khoản, tổng tiền, danh mục, tiêu đề nhật ký sửa được, sticker đã sắp xếp và danh sách khoản theo thời gian (tr. 3, 24).
- **FR-F03-06** Chi tiết khoản chi phải cho xem sticker/ảnh gốc, tên, tiền, giờ, danh mục, ví/cách thanh toán, tag, ghi chú (tr. 25).
- **FR-F03-07** Chi tiết khoản chi phải có **Sửa**, **Nhân bản**, **Sang trip**, **Xoá**; **Sang trip** chuyển vào F05 (tr. 25).
- **FR-F03-08** Lọc: chọn nhanh danh mục, hoặc mở **Lọc sổ** để kết hợp danh mục, tag, ví, cách thanh toán và khoảng tiền; có **Đặt lại**, số bộ lọc đang bật và nút ghi số kết quả (tr. 22, 26).
- **FR-F03-09** Chỉnh trang: đổi tiêu đề; chọn sticker để xoay và đổi kích thước; đổi nền chấm/kẻ ô/kraft/trơn; **Xong** để lưu (tr. 24).
- **FR-F03-10** Chỉnh sticker không được tạo thêm giao dịch.
- **FR-F03-11** Có hành động **AI xếp lại** sticker (tr. 24). Mức dùng lượt AI: [TBD → OI-09].
- **FR-F03-12** Khi chưa có ngân sách, hệ thống hiển thị gợi ý sau 7 ngày ghi chép và không coi hạn mức là `0đ` (tr. 13).
- **FR-F03-13** Trang ngày phải có **Chia sẻ recap** dẫn sang F04 (tr. 3).
- **FR-F03-14** Có lối vào tìm kiếm (tr. 22). Màn kết quả và quy tắc khớp: [TBD → OI-10].
- **FR-F03-15** Ngày trống, không có kết quả lọc, xác nhận xoá, lưu/huỷ khi sửa, quy tắc nhân bản, cập nhật số liệu khi chuyển khoản sang trip: [TBD → OI-11].

**Tiêu chí chấp nhận**

- **AC-F03-01** Cho một tháng có khoản chi. Thì tổng tháng bằng tổng các tổng ngày trên lịch. (FR-F03-01, FR-F03-02)
- **AC-F03-02** Khi chọn một ngày. Thì số khoản và tổng hiển thị khớp danh sách ở trang ngày. (FR-F03-03, FR-F03-05)
- **AC-F03-03** Khi lọc theo một danh mục và một ví. Thì chỉ hiện khoản khớp cả hai, và nút ghi đúng số kết quả. Khi **Đặt lại**. Thì hiện lại toàn bộ. (FR-F03-08)
- **AC-F03-04** Khi xoay và đổi cỡ một sticker rồi chọn **Xong**. Thì mở lại trang vẫn giữ bố cục; số khoản và tổng ngày không đổi. (FR-F03-09, FR-F03-10)
- **AC-F03-05** Cho người dùng chưa đặt ngân sách. Thì Sổ không hiển thị hạn mức `0đ`. (FR-F03-12)
- **AC-F03-06** Cùng một khoản mở từ Lịch và từ Timeline. Thì hiển thị cùng tên, tiền, giờ. (FR-F03-04, FR-F03-06)

```mermaid
sequenceDiagram
  actor U as Người dùng
  participant APP as Sổ
  participant L as Kho sổ

  U->>APP: Mở tab Sổ, chọn tháng
  APP->>L: Lấy khoản chi của tháng
  L-->>APP: Khoản chi và tổng từng ngày
  APP-->>U: Lịch, tổng tháng, tình trạng ngân sách
  U->>APP: Chọn ngày
  APP-->>U: Số khoản, tổng, Mở trang ngày
  U->>APP: Mở trang ngày
  APP->>L: Lấy bố cục trang và sticker
  L-->>APP: Tiêu đề, nền, vị trí sticker
  APP-->>U: Trang nhật ký và danh sách khoản
  U->>APP: Chọn một khoản
  APP-->>U: Chi tiết khoản chi
  alt Sửa
    U->>APP: Sửa và lưu
    APP->>L: Cập nhật khoản chi
  else Nhân bản
    U->>APP: Nhân bản
    APP->>L: Tạo khoản mới từ khoản gốc
  else Sang trip
    U->>APP: Chọn trip
    APP->>L: Gắn khoản vào trip, đi tiếp F05
  else Xoá
    U->>APP: Xoá
    APP->>L: Gỡ khoản chi
  end
  APP-->>U: Trang ngày đã cập nhật
```

---

#### 3.2.4 F04 — Recap & chia sẻ (tr. 27–29, 37, 46)

**Mục tiêu:** xem tổng kết và chủ động chọn dữ liệu được chia sẻ.

```mermaid
flowchart LR
  A["Người dùng cá nhân"]
  M["Thành viên nhóm"]
  T["Bộ hẹn giờ"]
  EXT["Zalo, Instagram, Threads"]
  subgraph S["F04 Recap & chia sẻ"]
    U17(["UC-17 Xem recap"])
    U18(["UC-18 Chia sẻ trang recap"])
    U19(["UC-19 Gửi recap cho cả nhóm"])
  end
  A --- U17
  A --- U18
  M --- U17
  M --- U19
  T --- U17
  U18 --- EXT
  U19 -. "extend" .-> U17
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-17 | Xem recap | Tuần có từ 5 khoản; hoặc trip/quỹ đã quyết toán | Xem story tổng kết |
| UC-18 | Chia sẻ trang recap | Đang xem một trang recap | Ảnh được lưu hoặc chuyển tới kênh chia sẻ đúng lựa chọn riêng tư |
| UC-19 | Gửi recap cho cả nhóm | Recap trip/quỹ | Thành viên nhóm nhận recap |

**Yêu cầu chức năng**

- **FR-F04-01** Recap tuần phải có khi tuần có từ 5 khoản; xuất hiện tối Chủ nhật qua thông báo và thẻ đầu tab **Sổ** (tr. 27).
- **FR-F04-02** Recap tuần mở dạng story nhiều trang (ví dụ 6 trang) có thanh tiến độ, trước/sau, đóng và **Chia sẻ trang này** (tr. 28).
- **FR-F04-03** Màn chia sẻ phải có bản xem trước và các công tắc **Ẩn số tiền**, danh mục top và chữ **Làm bằng Dán**; bản xem trước cập nhật theo lựa chọn (tr. 29).
- **FR-F04-04** Khi ẩn số tiền, recap hiển thị số sticker hoặc so sánh phần trăm thay cho tiền (tr. 29).
- **FR-F04-05** Kênh chia sẻ: Instagram, Threads, Zalo hoặc **Lưu ảnh** (tr. 29).
- **FR-F04-06** Khi ẩn tiền, số tiền phải bị loại khỏi ảnh xuất thực tế, không chỉ che ở bản xem trước. (Bắt buộc: kịch bản chấp nhận 16 của `DESIGN.md` yêu cầu điều này, dù nguồn ghi là khuyến nghị.)
- **FR-F04-07** Recap tháng công bố ngày 1 tháng sau; recap năm công bố giữa tháng 12 (tr. 27). Bố cục và nội dung: [TBD → OI-12].
- **FR-F04-08** Recap trip có sau kết toán (F05): tổng chi, phần mỗi người, sticker, phân bổ danh mục; có **Gửi cho cả nhóm** và **Chia sẻ story** (tr. 37).
- **FR-F04-09** Recap quỹ có sau quyết toán (F06): tổng góp, tổng chi, hoàn tiền, phân bổ danh mục; cùng hai hành động chia sẻ (tr. 46).
- **FR-F04-10** Việc người dùng đăng thành công trong ứng dụng khác nằm ngoài phạm vi Dán.
- **FR-F04-11** Đủ 6 trang recap tuần, điều kiện Free/Pro, trạng thái xuất lỗi, xử lý khi máy không có ứng dụng nhận chia sẻ, recap ngày: [TBD → OI-12].

**Tiêu chí chấp nhận**

- **AC-F04-01** Cho tuần có 4 khoản. Thì không có recap tuần. Cho tuần có 5 khoản. Thì thẻ recap xuất hiện ở đầu tab Sổ. (FR-F04-01)
- **AC-F04-02** Khi bật **Ẩn số tiền** rồi xuất. Thì ảnh xuất không chứa số tiền nào. (FR-F04-06)
- **AC-F04-03** Khi tắt **Làm bằng Dán** rồi xuất. Thì ảnh xuất không có dòng chữ đó. (FR-F04-03)
- **AC-F04-04** Cho trip chưa quyết toán. Thì không có recap trip. Khi trip chuyển sang **Đã quyết toán**. Thì recap trip mở được. (FR-F04-08)
- **AC-F04-05** Khi chọn **Lưu ảnh**. Thì ảnh lưu khớp bản xem trước ở thời điểm nhấn. (FR-F04-05)

```mermaid
sequenceDiagram
  participant T as Bộ hẹn giờ
  participant R as Bộ tạo recap
  participant L as Kho sổ
  actor U as Người dùng
  participant APP as Recap
  participant IOS as iOS share sheet

  T->>R: Tối Chủ nhật
  R->>L: Đếm khoản trong tuần
  L-->>R: Số khoản và số liệu tuần
  alt Từ 5 khoản trở lên
    R-->>U: Thông báo và thẻ recap trong Sổ
  else Dưới 5 khoản
    R-->>R: Không tạo recap tuần
  end
  U->>APP: Mở recap
  APP-->>U: Story nhiều trang
  U->>APP: Chia sẻ trang này
  APP-->>U: Bản xem trước và tuỳ chọn công khai
  U->>APP: Bật Ẩn số tiền
  APP-->>U: Bản xem trước không có số tiền
  U->>APP: Chọn kênh hoặc Lưu ảnh
  APP->>APP: Xuất ảnh theo lựa chọn riêng tư
  APP->>IOS: Chuyển ảnh tới kênh đã chọn
```

---

#### 3.2.5 F05 — Chuyến đi & chia nợ (tr. 5, 30–38)

**Mục tiêu:** ghi người đã trả, phân bổ phần chi và theo dõi thanh toán sau chuyến đi.

```mermaid
flowchart LR
  O["Chủ trip"]
  M["Thành viên trip"]
  G["Người chỉ tên"]
  T["Bộ hẹn giờ"]
  subgraph S["F05 Chuyến đi & chia nợ"]
    U20(["UC-20 Tạo trip"])
    U21(["UC-21 Mời thành viên"])
    U22(["UC-22 Ghi khoản trip và chia"])
    U23(["UC-23 Chốt trip"])
    U24(["UC-24 Xem kết toán và trả nợ"])
    U25(["UC-25 Xác nhận đã nhận tiền"])
    U26(["UC-26 Theo dõi và nhắc nợ"])
    U27(["UC-27 Chia một khoản không tạo trip"])
    U28(["UC-28 Xem nghĩa vụ qua link web"])
    U53(["UC-53 Báo đã chuyển tiền"])
    U54(["UC-54 Báo thiếu khoản"])
    U55(["UC-55 Nhập tài khoản nhận tiền"])
    U56(["UC-56 Làm thay người chỉ tên"])
  end
  M --- U53
  M --- U54
  M --- U55
  O --- U56
  O --- U20
  O --- U21
  O --- U23
  M --- U22
  M --- U24
  M --- U25
  M --- U26
  M --- U27
  G --- U28
  T --- U23
  T --- U26
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-20 | Tạo trip | — | Trip ở trạng thái đang mở |
| UC-21 | Mời thành viên | Trip đang mở | Thành viên có app hoặc chỉ tên được thêm |
| UC-22 | Ghi khoản trip và chia | Có thành viên, người trả | Tổng chi, ngân sách, số dư tạm cập nhật |
| UC-23 | Chốt trip | Trip đang mở | Thành viên có app kiểm tra 24 giờ; trip khoá |
| UC-24 | Xem kết toán và trả nợ | Trip đã khoá | Danh sách chuyển khoản đã gộp, VietQR |
| UC-25 | Xác nhận đã nhận tiền | Có khoản nợ chờ | Khoản nợ được ghi nhận đã trả một phần hoặc đủ |
| UC-26 | Theo dõi và nhắc nợ | Có nợ chưa trả | Nhắc qua Zalo hoặc tự nhắc |
| UC-27 | Chia một khoản không tạo trip | Có một khoản chi cá nhân | Khoản phải thu nằm trong mục Nợ |
| UC-28 | Xem nghĩa vụ qua link web | Có link cá nhân còn hiệu lực | Người chỉ tên thấy số phải trả và VietQR của riêng mình |
| UC-53 | Báo đã chuyển tiền | Có khoản nợ đang chờ | Khoản nợ **Đã báo trả**; người nhận được báo |
| UC-54 | Báo thiếu khoản | Trip đang kiểm tra | Trip không khoá, quay về **Đang mở** |
| UC-55 | Nhập tài khoản nhận tiền | Đã đăng nhập | Tài khoản được lưu, dùng tạo VietQR |
| UC-56 | Làm thay người chỉ tên | Là chủ trip | Báo trả, xác nhận nhận tiền hoặc nhập tài khoản thay người chỉ tên |

**Yêu cầu chức năng**

- **FR-F05-01** Tạo trip với tên, ảnh bìa, ngày đi/về, tiền tệ (VND, USD, THB trong mockup) và ngân sách tuỳ chọn (tr. 30).
- **FR-F05-02** Mời bằng link, QR, Zalo hoặc thêm người chỉ bằng tên; link mời hết hạn sau 7 ngày (tr. 31).
- **FR-F05-03** Danh sách thành viên phải phân biệt người có app và người chỉ tên (tr. 31).
- **FR-F05-04** Người chỉ tên vẫn có phần chia và nhận link web xem nghĩa vụ trả cùng VietQR (tr. 31).
- **FR-F05-05** Khi trip đang mở, composer nhận ngữ cảnh trip; trip có thể tự gắn vào khoản mới và hiện Live Activity với tổng chi và ghi nhanh (tr. 30).
- **FR-F05-06** Ghi khoản trip phải có người trả và kiểu chia: chia đều, một số người, theo số tiền, hoặc theo món (tr. 32–33). Composer hiểu câu như `lẩu 600k An trả chia 4`.
- **FR-F05-07** Chia theo món: chọn người dùng từng món; món chung chia đều cho người được chọn; hiển thị tổng mỗi người trước khi lưu (tr. 33).
- **FR-F05-08** Tổng các phần chia phải bằng tổng khoản chi (BR-02).
- **FR-F05-09** **Lưu vào trip** phải cập nhật tổng chi, ngân sách và số dư tạm từng người (tr. 32–34).
- **FR-F05-10** Bảng trip phải hiển thị chi so với ngân sách, danh sách khoản, số dư thành viên và người đang ứng nhiều nhất (tr. 34).
- **FR-F05-11** **Chốt trip** phải hiện tổng cuối, cảnh báo không thêm khoản sau khi chốt, và hai lựa chọn **Kết thúc trip, gửi kiểm tra** / **Chưa, vẫn đang đi** (tr. 35).
- **FR-F05-12** Khi gửi kiểm tra, thành viên có app nhận thông báo và có 24 giờ báo thiếu khoản; sau đó trip khoá. Người chỉ tên không cần xác nhận (tr. 35).
- **FR-F05-13** Kết toán phải hiển thị số đã trả, số dư ròng được nhận/cần trả của từng người và danh sách chuyển khoản đã gộp (tr. 5, 35). Số dư ròng theo BR-04. "Đã gộp" nghĩa là một trip có n thành viên cần không quá n − 1 khoản chuyển; hệ thống không cam kết đó là số khoản chuyển ít nhất có thể.
- **FR-F05-14** Mỗi khoản chuyển phải có trạng thái, thông tin ngân hàng người nhận, VietQR, nội dung chuyển khoản, chia sẻ Zalo và xác nhận của người nhận (tr. 5, 36).
- **FR-F05-15** Chuyển khoản diễn ra ngoài app. Mã QR không tự chứng minh đã nhận tiền.
- **FR-F05-16** Mục **Nợ** phải tách **Người khác nợ bạn** và **Bạn nợ người khác**, có khoản đang chờ và đã xong; cho nhắc qua Zalo, ghi nhận trả một phần hoặc đủ (tr. 36).
- **FR-F05-17** Tự nhắc nợ sau 3 ngày, tối đa 3 lần; tắt được theo từng người (tr. 36).
- **FR-F05-18** Khi các khoản cần trả hoàn tất, trip vào lưu trữ **Đã quyết toán** và mở recap qua F04 (tr. 37).
- **FR-F05-19** Chia một khoản không tạo trip: chọn người, có/không tính phần của mình, gửi VietQR, **Lưu và theo dõi trong mục Nợ** (tr. 38).
- **FR-F05-20** Thanh toán nợ không được tạo khoản tiêu dùng mới (BR-06).
- **FR-F05-21** Tranh chấp về khoản đã ghi, mở lại trip sau khi đã khoá, thành viên rời trip: [TBD → OI-14]. Đa tiền tệ và tỷ giá: [TBD → OI-15].
- **FR-F05-25** Phần chia lẻ được gộp rồi mới làm tròn; chủ trip chịu phần dư (PO chốt 2026-11-14, OI-15):
  - **FR-F05-25a** Hệ thống không làm tròn phần chia ở từng khoản. Phần lẻ của mỗi thành viên được cộng gộp qua mọi khoản của trip.
  - **FR-F05-25b** Khi kết toán, tổng phần chia của từng thành viên (trừ chủ trip) được làm tròn xuống tới đồng, một lần duy nhất.
  - **FR-F05-25c** Chủ trip chịu phần dư còn lại: phần chia của chủ trip bằng tổng chi của trip trừ tổng phần chia đã làm tròn của các thành viên khác.
  - **FR-F05-25d** Phần dư chủ trip chịu thêm luôn nhỏ hơn số thành viên của trip, tính bằng đồng.
  - **FR-F05-25e** Ở từng khoản, phần chia hiển thị làm tròn tới đồng và có ghi chú rằng số chính xác được tính khi kết toán.
  - **FR-F05-25f** Với chia một khoản không tạo trip (FR-F05-19), người trả khoản đó chịu phần dư.
- **FR-F05-26** Tài khoản nhận tiền:
  - **FR-F05-26a** Người dùng đã đăng nhập nhập được tài khoản nhận tiền gồm ngân hàng, số tài khoản và tên chủ tài khoản, trong **Tôi**; tài khoản dùng lại cho mọi trip.
  - **FR-F05-26b** Khi kết toán cho thấy một thành viên được nhận tiền mà chưa có tài khoản nhận tiền, hệ thống phải nhắc người đó nhập.
  - **FR-F05-26c** VietQR chỉ được tạo khi người nhận có tài khoản nhận tiền. Nếu chưa có, khoản chuyển vẫn hiện số tiền và tên người nhận, ghi rõ chưa có thông tin chuyển khoản, và vẫn báo trả, xác nhận được.
  - **FR-F05-26d** Tài khoản nhận tiền của một người chỉ hiện cho những người đang nợ người đó trong cùng trip (mục 2.10, phần B). Quy tắc này phải được kiểm tra ở máy chủ, không chỉ ẩn trên giao diện.
  - **FR-F05-26e** Dán không kiểm tra được số tài khoản có tồn tại hay tên chủ tài khoản có khớp. Khi nhập, người dùng phải xem lại và xác nhận; màn chuyển khoản phải nhắc người trả đối chiếu tên trong ứng dụng ngân hàng.
  - **FR-F05-26f** Danh sách ngân hàng dùng để tạo VietQR phải cập nhật được mà không cần phát hành bản ứng dụng mới.
- **FR-F05-27** Link web cá nhân cho người chỉ tên:
  - **FR-F05-27a** Mỗi người chỉ tên có một link riêng, không đoán được; link không dùng chung cho cả trip.
  - **FR-F05-27b** Trang chỉ hiện nghĩa vụ của chính người đó: số phải trả hoặc được nhận, tên người đối ứng, trạng thái, và VietQR của các khoản người đó phải trả. Trang không hiện số dư hay tài khoản của thành viên khác.
  - **FR-F05-27c** Trang chỉ xem; không báo trả hay xác nhận được từ trang.
  - **FR-F05-27d** Khi một khoản nợ đã **Đã trả**, trang thôi hiện thông tin ngân hàng của khoản đó.
  - **FR-F05-27e** Link hết hiệu lực 30 ngày sau khi trip **Đã quyết toán**. Chủ trip thu hồi và tạo lại link được bất cứ lúc nào; link cũ mất hiệu lực ngay.
  - **FR-F05-27f** Trang không được để công cụ tìm kiếm lập chỉ mục.
  - **FR-F05-27g** Mã bí mật trong link phải ngẫu nhiên, dài tối thiểu 128 bit, và máy chủ chỉ lưu dạng băm của nó.
  - **FR-F05-27h** Trang không được tải mã hay tài nguyên của bên thứ ba, không gửi địa chỉ trang cho trang khác qua referrer, và không đặt số tiền, tên hay thông tin ngân hàng vào phần xem trước link mà ứng dụng nhắn tin hiển thị.
  - **FR-F05-27i** Máy chủ phải giới hạn số lần thử mở link sai từ cùng một nguồn.
- **FR-F05-28** Chủ trip làm thay người chỉ tên:
  - **FR-F05-28a** Khi người nhận tiền là người chỉ tên, một thành viên có app **không phải người trả khoản đó** xác nhận đã nhận tiền thay họ. Mặc định là chủ trip; nếu chủ trip chính là người trả thì bất kỳ thành viên có app nào khác làm được.
  - **FR-F05-28b** Khi người trả là người chỉ tên, người nhận xác nhận thẳng (FR-F05-22d); chủ trip cũng báo trả thay được.
  - **FR-F05-28c** Chủ trip nhập được tài khoản nhận tiền thay người chỉ tên.
  - **FR-F05-28d** Mọi hành động làm thay phải được ghi lại kèm người thực hiện và hiển thị là "xác nhận thay".
  - **FR-F05-28e** Tự nhắc nợ (FR-F05-17) chỉ gửi tới thành viên có app. Với người chỉ tên, chủ trip nhắc bằng cách gửi lại link web qua Zalo.
  - **FR-F05-28f** Nếu trip không có thành viên có app nào khác ngoài người trả, người trả tự xác nhận được. Khoản đó phải mang nhãn "tự xác nhận" trong trip và trên link web của người nhận, để người nhận thấy và phản đối được với chủ trip.
- **FR-F05-29** Chủ trip và thành viên có app phải đăng nhập trước khi tạo hoặc tham gia trip (mục 2.10, phần A). Người chỉ tên không cần.
- **FR-F05-30** Ghi khoản trip khi mất mạng (đóng phần "mất mạng" của OI-05 cho bản đầu):
  - **FR-F05-30a** Thành viên ghi được khoản vào trip đang mở khi không có mạng. Khoản lưu trên máy với nhãn **Chờ đồng bộ**.
  - **FR-F05-30b** Số dư tạm trên máy đó tính cả khoản chờ đồng bộ và ghi rõ là chưa đồng bộ.
  - **FR-F05-30c** Khi có mạng lại, khoản tự gửi lên. Gửi lại nhiều lần không được tạo khoản trùng (BR-11).
  - **FR-F05-30d** Mời thành viên, gửi kiểm tra, báo thiếu, báo trả, xác nhận nhận tiền và nhập tài khoản nhận tiền đều cần mạng. Khi mất mạng, hệ thống nói rõ là cần mạng và không xếp hàng các hành động này.
  - **FR-F05-30e** Nếu khi đồng bộ trip đã sang **Đang kiểm tra** hoặc **Đã khoá**, khoản chờ không vào trip. Khoản được giữ làm bản nháp trên máy; nếu trip đang kiểm tra, người dùng được gợi ý báo thiếu với nội dung điền sẵn từ bản nháp.
- **FR-F05-31** Gắn người chỉ tên vào tài khoản (ID-05):
  - **FR-F05-31a** Chủ trip tạo được link mời riêng cho một thành viên chỉ tên.
  - **FR-F05-31b** Khi người nhận link đăng nhập và chấp nhận, thành viên chỉ tên đó trở thành thành viên có app. Phần chia, số dư và khoản nợ giữ nguyên.
  - **FR-F05-31c** Sau khi gắn, link web cá nhân cũ mất hiệu lực.
  - **FR-F05-31d** Tài khoản nhận tiền do chủ trip nhập thay được giữ cho tới khi chính người đó xác nhận hoặc sửa.
  - **FR-F05-31e** Một thành viên chỉ tên chỉ gắn được với một tài khoản; gắn rồi thì không gắn lại cho người khác.
- **FR-F05-32** Sửa khoản trong trip đang mở (PO duyệt 2026-11-14, OI-43; tài liệu nguồn không nói ai được sửa khoản trip):
  - **FR-F05-32a** Người tạo khoản và chủ trip sửa hoặc xoá được khoản đó khi trip **Đang mở**.
  - **FR-F05-32b** Hai người sửa cùng một khoản thì gộp theo từng trường như ví chung (FR-F07-10). Thứ tự "sửa sau" do máy chủ xác định theo lúc nhận, không theo đồng hồ của máy người dùng.
  - **FR-F05-32c** Mọi thay đổi được ghi vào lịch sử mà mọi thành viên xem được.
- **FR-F05-33** Mã mời nhập tay (PM chốt 2026-11-14, OI-44):
  - **FR-F05-33a** Mỗi lời mời vào trip có thêm một mã ngắn 6 ký tự, hiển thị cùng link và QR.
  - **FR-F05-33b** Người vừa cài app nhập được mã này sau khi đăng nhập để vào đúng trip, không cần mở lại link.
  - **FR-F05-33c** Mã có cùng hạn 7 ngày với link mời và mất hiệu lực cùng lúc.
  - **FR-F05-33d** Máy chủ giới hạn số lần nhập sai mã từ cùng một tài khoản.
- **FR-F05-24** Báo thiếu khoản chặn việc kết thúc trip (PO chốt 2026-11-14, OI-14):
  - **FR-F05-24a** Trong 24 giờ kiểm tra, thành viên có app báo được là còn thiếu khoản.
  - **FR-F05-24b** Khi có ít nhất một báo thiếu, trip không được khoá và không được kết toán, trừ trường hợp ở FR-F05-24g.
  - **FR-F05-24c** Báo thiếu được gom trong suốt 24 giờ; trip vẫn **Đang kiểm tra** để các thành viên khác kiểm tra tiếp. Chủ trip được báo ngay khi có báo thiếu. Hết 24 giờ mà có báo thiếu ở vòng 1 hoặc 2 thì trip quay về **Đang mở** để bổ sung khoản; chủ trip cũng chủ động mở lại sớm được. Sau đó chủ trip phải gửi kiểm tra lại với 24 giờ mới.
  - **FR-F05-24d** Trip khoá khi hết 24 giờ mà không có báo thiếu nào đang chờ xử lý, hoặc theo FR-F05-24g.
  - **FR-F05-24e** Mỗi báo thiếu phải nêu khoản bị thiếu: mô tả ngắn và số tiền ước chừng. Báo thiếu không có nội dung thì không được gửi.
  - **FR-F05-24f** Khi trip quay về **Đang mở**, chủ trip xử lý từng báo thiếu bằng một trong hai cách: bổ sung khoản, hoặc từ chối kèm lý do. Người báo thấy kết quả.
  - **FR-F05-24g** Một trip có tối đa 3 vòng kiểm tra; quy tắc này ngăn một người chặn kết toán vô hạn. Ở vòng thứ 3 trip không mở lại nữa. Thay vào đó:
    - Chủ trip xử lý từng báo thiếu ngay trong vòng 3: bổ sung khoản tương ứng, hoặc từ chối kèm lý do. Khoản bổ sung phải gắn với một báo thiếu; chủ trip không thêm được khoản nào khác.
    - Mọi thành viên được báo về khoản vừa bổ sung, nhưng không có vòng kiểm tra mới cho nó.
    - Chủ trip khoá được trip dù còn báo thiếu; báo thiếu còn lại được giữ như ghi chú mà mọi thành viên xem được.
    - Hết 24 giờ của vòng 3 mà không còn báo thiếu đang chờ thì trip tự khoá. Còn báo thiếu đang chờ thì trip đợi chủ trip xử lý hoặc khoá.
- **FR-F05-23** Từ lúc chủ trip chọn **Kết thúc trip, gửi kiểm tra**, trip ở chế độ chỉ xem (PO chốt 2026-11-14, OI-14):
  - **FR-F05-23a** Mọi thành viên, kể cả chủ trip, xem được khoản chi, phần chia và số dư.
  - **FR-F05-23b** Không ai thêm, sửa, xoá khoản hay đổi phần chia trong 24 giờ kiểm tra và sau khi trip khoá. Ngoại lệ duy nhất là việc chủ trip bổ sung khoản để xử lý báo thiếu ở vòng 3 (FR-F05-24g).
  - **FR-F05-23c** Composer không được gắn khoản mới vào trip đang kiểm tra hoặc đã khoá.
- **FR-F05-22** Xác nhận trả nợ gồm hai bước (PO chốt 2026-11-14, OI-16):
  - **FR-F05-22a** Người trả báo đã chuyển; khoản nợ chuyển sang **Đã báo trả** và người nhận được thông báo.
  - **FR-F05-22b** Người nhận xác nhận đã nhận tiền; chỉ khi đó khoản nợ mới là **Đã trả**. Người trả tự báo không làm khoản nợ kết thúc.
  - **FR-F05-22c** Trip chỉ vào **Đã quyết toán** khi mọi khoản nợ đều **Đã trả**.
  - **FR-F05-22d** Người nhận phải xác nhận thẳng được mà không cần người trả báo trước (trả tiền mặt, hoặc người trả là người chỉ tên không có app). Yêu cầu này bắt buộc: thiếu nó, khoản nợ của người chỉ tên không bao giờ kết thúc.
  - **FR-F05-22e** Trả một phần cũng qua hai bước; số còn nợ chỉ giảm sau khi người nhận xác nhận.
  - **FR-F05-22f** Người nhận phủ nhận: với khoản **Đã báo trả**, người nhận chọn được **Chưa nhận được** kèm ghi chú. Khoản nợ quay về **Chờ**, người trả được báo, và số còn nợ không đổi.
  - **FR-F05-22g** Người nhận im lặng: khoản **Đã báo trả** quá 3 ngày thì người nhận được nhắc. Quá 7 ngày kể từ lúc báo trả, một thành viên có app không phải người trả xác nhận thay được, theo đúng quy tắc ở FR-F05-28a và ghi là "xác nhận thay". Nếu không có thành viên nào như vậy, khoản nợ giữ nguyên **Đã báo trả** và tiếp tục nhắc.

**Tiêu chí chấp nhận**

- **AC-F05-01** Cho trip 4 người. Khi ghi khoản 600.000đ chia đều. Thì mỗi người chịu 150.000đ và tổng phần chia bằng 600.000đ. (FR-F05-06, FR-F05-08)
- **AC-F05-02** Cho số liệu ví dụ bên dưới. Thì số dư ròng là Nam +1.200.000đ, An +400.000đ, Linh −400.000đ, Minh −1.200.000đ; tổng bằng 0; danh sách chuyển gồm đúng hai khoản. (FR-F05-13)
- **AC-F05-03** Cho người chỉ tên có phần chia. Khi mở link web. Thì thấy số phải trả và VietQR mà không cần cài app. (FR-F05-04)
- **AC-F05-04** Khi người trả báo đã chuyển. Thì khoản nợ là **Đã báo trả**, số còn nợ không đổi và trip chưa quyết toán. Khi người nhận xác nhận. Thì khoản nợ là **Đã trả** và không khoản chi mới nào xuất hiện trong Sổ của hai bên. (FR-F05-22a, FR-F05-22b, FR-F05-20)
- **AC-F05-05** Cho khoản nợ chưa trả. Thì hệ thống tự nhắc cách nhau 3 ngày và dừng sau lần thứ 3. Khi tắt nhắc cho một người. Thì người đó không nhận nhắc nữa. (FR-F05-17)
- **AC-F05-06** Cho link mời tạo quá 7 ngày. Khi mở. Thì không tham gia được. (FR-F05-02)
- **AC-F05-07** Khi chia theo món với một món chung cho 3 người. Thì món đó chia đều cho 3 người và tổng mỗi người hiện trước khi lưu. (FR-F05-07)
- **AC-F05-08** Khi chọn **Chưa, vẫn đang đi**. Thì trip vẫn đang mở và không thông báo nào được gửi. (FR-F05-11)
- **AC-F05-09** Cho trip có hai khoản nợ, một **Đã trả** và một **Đã báo trả**. Thì trip chưa vào **Đã quyết toán**. (FR-F05-22c)
- **AC-F05-10** Cho trip đang trong 24 giờ kiểm tra. Thì thành viên mở được danh sách khoản và số dư. Khi thử thêm, sửa hoặc xoá một khoản. Thì không thực hiện được và tổng trip không đổi. (FR-F05-23)
- **AC-F05-11** Cho trip đang trong 24 giờ kiểm tra ở vòng 1. Khi một thành viên báo thiếu khoản. Thì chủ trip nhận thông báo, trip vẫn **Đang kiểm tra**, và thành viên khác vẫn báo thiếu thêm được. Khi hết 24 giờ. Thì trip về **Đang mở** và không có danh sách chuyển khoản nào được tạo. Cho không ai báo thiếu. Khi hết 24 giờ. Thì trip khoá và kết toán hiển thị. (FR-F05-24)
- **AC-F05-12** Cho trip 3 người A (chủ trip), B, C và một khoản 100.000đ chia đều. Khi kết toán. Thì B chịu 33.333đ, C chịu 33.333đ, A chịu 33.334đ; tổng bằng 100.000đ. (FR-F05-25)
- **AC-F05-13** Cho trip ở AC-F05-12 có thêm khoản 50.000đ chia đều. Khi kết toán. Thì mỗi người chịu đúng 50.000đ và chủ trip không chịu thêm đồng nào, vì phần lẻ đã được gộp. (FR-F05-25a)
- **AC-F05-14** Cho người nhận tiền là người chỉ tên. Khi chủ trip xác nhận thay. Thì khoản nợ là **Đã trả**, lịch sử ghi "xác nhận thay" kèm tên chủ trip, và trip quyết toán được. (FR-F05-28a, FR-F05-28d)
- **AC-F05-15** Cho người trả là người chỉ tên và khoản nợ đang **Chờ**. Khi người nhận xác nhận thẳng. Thì khoản nợ là **Đã trả** mà không qua **Đã báo trả**. (FR-F05-22d)
- **AC-F05-16** Cho người nhận chưa có tài khoản nhận tiền. Thì khoản chuyển không có VietQR, có ghi chú chưa có thông tin chuyển khoản, và người nhận được nhắc nhập. Khi người nhận nhập tài khoản. Thì VietQR xuất hiện. (FR-F05-26b, FR-F05-26c)
- **AC-F05-17** Cho trip có A nợ B và C không nợ B. Thì A thấy tài khoản nhận tiền của B; C không thấy. (FR-F05-26d)
- **AC-F05-18** Cho link web của người chỉ tên X. Thì trang chỉ hiện các khoản của X và không hiện số dư của thành viên khác. Khi khoản của X **Đã trả**. Thì trang thôi hiện thông tin ngân hàng. Khi chủ trip thu hồi link. Thì link cũ không mở được. (FR-F05-27)
- **AC-F05-19** Cho người chưa đăng nhập. Khi tạo trip hoặc mở link mời. Thì được yêu cầu đăng nhập trước. (FR-F05-29) Vế "ghi khoản cá nhân không bị yêu cầu đăng nhập" của C-01 không kiểm được ở bản đầu, vì bản đầu chưa có khoản cá nhân (mục 2.8); vế này hoãn tới bản có Sổ.
- **AC-F05-20** Cho trip ở vòng kiểm tra thứ 3 còn một báo thiếu chưa xử lý. Khi chủ trip khoá. Thì trip khoá, kết toán hiển thị, và báo thiếu đó hiện như ghi chú cho mọi thành viên. Cho trip ở vòng 1 hoặc 2 còn báo thiếu. Thì chủ trip không khoá được. (FR-F05-24g)
- **AC-F05-21** Khi gửi báo thiếu mà không nhập mô tả. Thì không gửi được. Khi chủ trip từ chối một báo thiếu kèm lý do. Thì người báo thấy lý do. (FR-F05-24e, FR-F05-24f)
- **AC-F05-22** Cho chủ trip nợ một người chỉ tên, và trip có một thành viên có app khác. Thì chủ trip không xác nhận thay được cho khoản đó; thành viên kia xác nhận được. (FR-F05-28a)
- **AC-F05-23** Cho trip chỉ có chủ trip và người chỉ tên, chủ trip nợ một người trong số đó. Khi chủ trip xác nhận. Thì khoản mang nhãn "tự xác nhận" trong trip và trên link web của người nhận. (FR-F05-28f)
- **AC-F05-24** Cho máy không có mạng và trip đang mở. Khi ghi một khoản. Thì khoản hiện với nhãn **Chờ đồng bộ**. Khi có mạng lại. Thì thành viên khác thấy đúng một khoản đó, không trùng. (FR-F05-30a, FR-F05-30c)
- **AC-F05-25** Cho khoản chờ đồng bộ và trip đã sang **Đang kiểm tra**. Khi có mạng lại. Thì khoản không vào trip, còn là bản nháp, và người dùng được gợi ý báo thiếu. (FR-F05-30e)
- **AC-F05-26** Cho máy không có mạng. Khi chọn báo đã chuyển tiền. Thì hệ thống báo cần mạng và trạng thái khoản nợ không đổi. (FR-F05-30d)
- **AC-F05-27** Cho người chỉ tên X có phần chia 300.000đ và một khoản nợ. Khi X chấp nhận link gắn tài khoản. Thì X là thành viên có app, phần chia và khoản nợ không đổi, và link web cũ của X không mở được. (FR-F05-31)
- **AC-F05-28** Cho trip đang mở có khoản do B tạo. Thì B và chủ trip sửa hoặc xoá được khoản đó; thành viên C không sửa được. Khi sửa. Thì lịch sử ghi người sửa và giá trị cũ, mọi thành viên xem được. (FR-F05-32a, FR-F05-32c)
- **AC-F05-29** Khi B sửa số tiền và chủ trip sửa danh mục của cùng một khoản. Thì cả hai thay đổi được giữ. Khi cả hai sửa số tiền. Thì giữ bản máy chủ nhận sau, dù đồng hồ máy người dùng lệch. (FR-F05-32b)
- **AC-F05-30** Cho người chưa cài app nhận link mời kèm mã 6 ký tự. Khi cài app, đăng nhập và nhập mã. Thì vào đúng trip đó. Cho mã đã quá 7 ngày. Khi nhập. Thì không vào được. (FR-F05-33)
- **AC-F05-31** Cho trip ở vòng 3 có một báo thiếu. Thì trip không quay về **Đang mở**. Khi chủ trip bổ sung khoản gắn với báo thiếu đó. Thì khoản vào trip, báo thiếu thành "đã bổ sung", mọi thành viên được báo. Khi chủ trip thử thêm một khoản không gắn báo thiếu nào. Thì không thêm được. (FR-F05-24g, FR-F05-23b)
- **AC-F05-32** Cho khoản nợ **Đã báo trả**. Khi người nhận chọn **Chưa nhận được** kèm ghi chú. Thì khoản nợ về **Chờ**, số còn nợ không đổi, người trả thấy ghi chú. (FR-F05-22f)
- **AC-F05-33** Cho khoản nợ **Đã báo trả** được 3 ngày. Thì người nhận được nhắc. Cho khoản đó được 6 ngày. Thì chưa ai xác nhận thay được. Cho khoản đó quá 7 ngày. Thì một thành viên có app không phải người trả xác nhận thay được, và lịch sử ghi "xác nhận thay". (FR-F05-22g)
- **AC-F05-34** Cho người dùng ở bản đầu chưa có trip nào đang mở. Khi nhấn **+**. Thì được yêu cầu chọn tạo trip hoặc chia một khoản; không lưu được khoản nào ngoài trip. (mục 2.8)

Ví dụ kết toán (tr. 35): tổng 4.800.000đ chia đều 4 người. Đã trả: Nam
2.400.000đ, An 1.600.000đ, Linh 800.000đ, Minh 0đ. Số dư ròng: Nam +1.200.000đ,
An +400.000đ, Linh −400.000đ, Minh −1.200.000đ. Chuyển khoản: Minh → Nam
1.200.000đ; Linh → An 400.000đ.

```mermaid
sequenceDiagram
  actor O as Chủ trip
  actor M as Thành viên
  participant APP as Ứng dụng Dán
  participant S as Bộ tính kết toán
  participant L as Kho trip
  participant N as Thông báo
  actor R as Người nhận tiền

  O->>APP: Tạo trip
  APP->>L: Lưu trip đang mở
  O->>APP: Mời bằng link, QR, Zalo hoặc tên
  M->>APP: Ghi khoản, chọn người trả và kiểu chia
  APP-->>M: Phần chia từng người
  M->>APP: Lưu vào trip
  APP->>L: Lưu khoản và phần chia
  APP-->>M: Tổng chi, ngân sách, số dư tạm
  O->>APP: Chốt trip, Kết thúc trip, gửi kiểm tra
  APP->>N: Gửi kiểm tra lần cuối cho thành viên có app
  Note over APP,N: 24 giờ kiểm tra, trip chỉ xem
  opt Thành viên thấy thiếu khoản
    M->>APP: Báo thiếu khoản
    APP->>L: Ghi báo thiếu, trip vẫn đang kiểm tra
    APP->>N: Báo chủ trip
  end
  break Hết 24 giờ, có báo thiếu ở vòng 1 hoặc 2
    APP->>L: Trip về Đang mở
    APP->>N: Báo chủ trip xử lý và gửi kiểm tra lại
  end
  APP->>L: Hết 24 giờ không còn báo thiếu chờ xử lý, trip khoá
  APP->>S: Tính số dư ròng và gộp chuyển khoản
  S->>L: Lấy tổng đã trả và phần chia
  L-->>S: Số liệu từng thành viên
  S-->>APP: Danh sách chuyển khoản
  opt Người nhận chưa có tài khoản nhận tiền
    APP-->>R: Nhắc nhập tài khoản nhận tiền
    R->>APP: Nhập ngân hàng, số tài khoản, tên chủ tài khoản
  end
  APP-->>M: Kết toán và VietQR
  M-->>R: Chuyển khoản ngoài app
  M->>APP: Báo đã chuyển
  APP->>L: Khoản nợ Đã báo trả
  APP->>N: Báo người nhận kiểm tra
  alt Người nhận có app
    R->>APP: Xác nhận đã nhận tiền
  else Người nhận là người chỉ tên
    O->>APP: Xác nhận thay, nếu chủ trip không phải người trả
  end
  APP->>L: Cập nhật trạng thái nợ, ghi người xác nhận
  alt Tất cả khoản đã trả
    APP->>L: Chuyển trip sang Đã quyết toán
    APP-->>M: Mở recap trip
  else Còn nợ chưa trả
    APP->>N: Tự nhắc sau 3 ngày, tối đa 3 lần
  end
```

---

#### 3.2.6 F06 — Quỹ nhóm (tr. 4, 39–46)

**Mục tiêu:** theo dõi tiền góp trước, chi từ quỹ và hoàn tiền minh bạch.

```mermaid
flowchart LR
  K["Thủ quỹ"]
  M["Thành viên quỹ"]
  T["Bộ hẹn giờ"]
  subgraph S["F06 Quỹ nhóm"]
    U29(["UC-29 Tạo quỹ"])
    U30(["UC-30 Góp quỹ"])
    U31(["UC-31 Xác nhận khoản góp"])
    U32(["UC-32 Ghi chi quỹ"])
    U33(["UC-33 Mở đợt góp thêm"])
    U34(["UC-34 Quyết toán quỹ"])
    U35(["UC-35 Vận hành quỹ định kỳ"])
  end
  K --- U29
  K --- U31
  K --- U33
  K --- U34
  M --- U30
  M --- U32
  T --- U35
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-29 | Tạo quỹ | Chọn thủ quỹ và tài khoản nhận tiền | Quỹ được tạo, lời mời được gửi |
| UC-30 | Góp quỹ | Là thành viên, còn khoản chưa góp | Khoản góp ở **Chờ xác nhận** |
| UC-31 | Xác nhận khoản góp | Có khoản chờ xác nhận | Khoản góp **Đã góp**, số dư tăng |
| UC-32 | Ghi chi quỹ | Quỹ đang hoạt động | Số dư giảm, hoặc quỹ ghi nợ người ứng |
| UC-33 | Mở đợt góp thêm | Số dư thấp | Đợt góp mới có hạn nộp riêng |
| UC-34 | Quyết toán quỹ | — | Hoàn ứng, hoàn dư hoặc chuyển kỳ; mở recap |
| UC-35 | Vận hành quỹ định kỳ | Quỹ loại định kỳ | Kỳ mới tự mở theo lịch |

**Yêu cầu chức năng**

- **FR-F06-01** Tạo quỹ bước 1: chọn một lần/định kỳ, tên, mục đích, liên kết trip tuỳ chọn, thủ quỹ và tài khoản ngân hàng nhận tiền (tr. 39).
- **FR-F06-02** Mọi màn góp tiền phải giải thích tiền vào thẳng tài khoản thủ quỹ, Dán không giữ tiền (tr. 39, 41).
- **FR-F06-03** Tạo quỹ bước 2: góp đều/riêng, mức góp, hạn nộp, ngưỡng báo thấp, vai trò; hiển thị tổng quỹ dự kiến; tạo quỹ và gửi lời mời (tr. 40).
- **FR-F06-04** Khoản góp có ba trạng thái **Chưa góp → Chờ xác nhận → Đã góp** (tr. 4, 41).
- **FR-F06-05** Thành viên chọn **Góp**, chuyển khoản ngoài app và gửi bằng chứng; khoản góp chuyển sang **Chờ xác nhận** (tr. 41).
- **FR-F06-06** Thủ quỹ **Xác nhận** để chuyển sang **Đã góp**; chỉ khi đó tổng góp và số dư mới tăng (tr. 4, BR-09).
- **FR-F06-07** Bảng quỹ phải hiển thị số dư, tổng góp đã xác nhận, chi tiêu, số người đã góp, trạng thái từng thành viên và khoản ứng chưa hoàn (tr. 4).
- **FR-F06-08** Ghi chi quỹ phải chọn **Trả bằng quỹ** hoặc **Ai đó ứng trước** và cho xem tác động lên số dư hoặc khoản quỹ nợ người ứng trước khi lưu (tr. 42). Composer hiểu `nước dừa 150k trả bằng quỹ`, `taxi 300k Nam ứng`, `Minh nộp quỹ 1tr25`.
- **FR-F06-09** **Trả bằng quỹ** giảm số dư quỹ và không tạo nợ hoàn cá nhân. **Ứng trước** ghi quỹ nợ người trả và không đồng thời trừ tiền mặt quỹ (BR-08).
- **FR-F06-10** **Lưu vào quỹ** cập nhật hoạt động, số dư; nếu số dư dự kiến xuống dưới ngưỡng thì cảnh báo và gợi ý đợt góp mới (tr. 4, 42).
- **FR-F06-11** Đợt góp thêm: theo tỷ lệ góp trước đó hoặc điều chỉnh mức góp/hạn nộp. Người chưa góp đợt cũ vẫn thấy số nợ cộng dồn (tr. 43).
- **FR-F06-12** Quyết toán quỹ dư: lấy tổng góp đã xác nhận trừ chi từ quỹ; hoàn ứng trước; rồi phân bổ phần dư (tr. 44).
- **FR-F06-13** Phần dư hoàn theo tỷ lệ thực góp, hoặc giữ sang kỳ sau; sau xác nhận, hệ thống hiển thị các khoản hoàn kèm VietQR và mở recap quỹ qua F04 (tr. 44–46).
- **FR-F06-14** Quỹ định kỳ tự mở kỳ theo lịch (ví dụ 00:00 ngày 1, hạn góp ngày 5); hiển thị số dư chuyển kỳ, khoản góp kỳ mới, số dư kỳ, trạng thái thành viên và khoản cố định dự kiến (tr. 45).
- **FR-F06-15** Khoản chi theo lịch của quỹ phải ở trạng thái chờ xác nhận, không tự thành chi đã xác nhận (tr. 45).
- **FR-F06-16** Góp tiền và hoàn tiền không được ghi thành chi tiêu mua sắm (BR-07).
- **FR-F06-17** Quyết toán khi quỹ thiếu: [TBD → OI-17]. Không suy ra quy tắc thu bù từ luồng quỹ dư.
- **FR-F06-18** Thành viên chưa góp khi đóng quỹ, thay thủ quỹ, xác nhận hoàn tiền: [TBD → OI-18]. Tránh tính trùng khi quỹ liên kết trip: [TBD → OI-19].
- **FR-F06-19** Quỹ có cho thành viên chỉ tên (không cài app) hay không: [TBD → OI-36].

**Tiêu chí chấp nhận**

- **AC-F06-01** Khi thành viên gửi bằng chứng góp. Thì khoản góp là **Chờ xác nhận** và số dư quỹ không đổi. Khi thủ quỹ xác nhận. Thì khoản góp là **Đã góp** và số dư tăng đúng số đã góp. (FR-F06-05, FR-F06-06)
- **AC-F06-02** Khi ghi 150.000đ **Trả bằng quỹ**. Thì số dư giảm 150.000đ và không có khoản quỹ nợ ai. (FR-F06-09)
- **AC-F06-03** Khi ghi 300.000đ do Nam ứng trước. Thì số dư quỹ không đổi và quỹ nợ Nam 300.000đ. (FR-F06-09)
- **AC-F06-04** Cho quỹ dư có khoản ứng ở AC-F06-03. Khi quyết toán. Thì Nam được hoàn 300.000đ trước; phần còn lại chia theo tỷ lệ thực góp; tổng các khoản hoàn bằng phần dư. (FR-F06-12, FR-F06-13)
- **AC-F06-05** Khi một khoản chi làm số dư dự kiến xuống dưới ngưỡng. Thì có cảnh báo và gợi ý đợt góp thêm trước khi lưu. (FR-F06-10)
- **AC-F06-06** Thì khoản góp và khoản hoàn không xuất hiện trong thống kê chi tiêu theo danh mục. (FR-F06-16)
- **AC-F06-07** Cho thành viên chưa góp đợt 1. Khi mở đợt 2. Thì số phải góp của người đó là tổng hai đợt. (FR-F06-11)

```mermaid
sequenceDiagram
  actor K as Thủ quỹ
  actor M as Thành viên
  participant APP as Ứng dụng Dán
  participant L as Kho quỹ

  K->>APP: Tạo quỹ, chọn tài khoản nhận tiền
  K->>APP: Đặt mức góp, hạn nộp, ngưỡng báo thấp
  APP->>L: Lưu quỹ và khoản góp Chưa góp
  APP-->>M: Lời mời tham gia quỹ
  M-->>K: Chuyển khoản ngoài app
  M->>APP: Góp, gửi bằng chứng
  APP->>L: Khoản góp Chờ xác nhận
  K->>APP: Xác nhận
  APP->>L: Khoản góp Đã góp, tăng số dư
  M->>APP: Ghi chi quỹ
  alt Trả bằng quỹ
    APP->>L: Giảm số dư quỹ
  else Ai đó ứng trước
    APP->>L: Ghi quỹ nợ người ứng
  end
  opt Số dư dưới ngưỡng
    APP-->>K: Cảnh báo, gợi ý đợt góp thêm
  end
  K->>APP: Mở Quyết toán quỹ
  APP->>L: Lấy tổng góp, chi từ quỹ, khoản ứng
  L-->>APP: Số liệu quyết toán
  APP-->>K: Hoàn ứng trước, sau đó phần dư
  alt Hoàn dư theo tỷ lệ thực góp
    K->>APP: Xác nhận quyết toán
    APP-->>M: Khoản hoàn và VietQR
  else Giữ sang kỳ sau
    K->>APP: Xác nhận chuyển kỳ
    APP->>L: Ghi số dư chuyển kỳ
  end
  APP-->>M: Recap quỹ
```

---

#### 3.2.7 F07 — Ví chung (tr. 63–71)

**Mục tiêu:** cùng ghi và xem chi tiêu hằng ngày nhưng giữ riêng ví cá nhân.

```mermaid
flowchart LR
  O["Chủ ví"]
  M["Thành viên"]
  V["Người chỉ xem"]
  I["Người được mời"]
  subgraph S["F07 Ví chung"]
    U36(["UC-36 Tạo ví chung"])
    U37(["UC-37 Mời và phân quyền"])
    U38(["UC-38 Tham gia hoặc từ chối"])
    U39(["UC-39 Ghi chi vào ví chung"])
    U40(["UC-40 Xem sổ ví chung"])
    U41(["UC-41 Sửa khoản và xem lịch sử xung đột"])
    U42(["UC-42 Quản lý thành viên và cài đặt"])
    U52(["UC-52 Nâng cấp Pro"])
  end
  O --- U36
  O --- U37
  O --- U42
  I --- U38
  O --- U39
  M --- U39
  O --- U40
  M --- U40
  V --- U40
  O --- U41
  M --- U41
  U52 -. "extend: ví chung thứ 2" .-> U36
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-36 | Tạo ví chung | Trong giới hạn gói | Ví chung được tạo |
| UC-37 | Mời và phân quyền | Là chủ ví | Lời mời chờ chấp nhận với vai trò đã chọn |
| UC-38 | Tham gia hoặc từ chối | Mở link mời, đã đăng nhập | Vào sổ ví chung, hoặc lời mời bị từ chối |
| UC-39 | Ghi chi vào ví chung | Có quyền ghi | Khoản lưu vào ví đang chọn |
| UC-40 | Xem sổ ví chung | Là thành viên | Thấy tổng tháng, ngân sách, phần mỗi người ghi |
| UC-41 | Sửa khoản và xem lịch sử | Trong phạm vi quyền | Thay đổi được gộp theo trường; lịch sử xem được |
| UC-42 | Quản lý thành viên và cài đặt | Theo quyền | Lời mời, vai trò, ngân sách, thông báo được cập nhật |

**Ma trận quyền** (tr. 65):

| Quyền | Chủ ví | Thành viên | Người chỉ xem |
|---|---|---|---|
| Xem mọi khoản và ngân sách của ví | Có | Có | Có |
| Thêm khoản | Có | Có | Không |
| Sửa khoản của mình | Có | Có | Không |
| Sửa khoản của người khác | Có | Không | Không |
| Đổi ngân sách | Có | Không | Không |
| Quản lý thành viên và cài đặt ví | Có | Không | Không |
| Xuất dữ liệu | TBD (OI-22) | TBD (OI-22) | TBD (OI-22) |

**Yêu cầu chức năng**

- **FR-F07-01** Tạo ví chung từ **Tôi → Ví → Tạo ví chung** với mục đích, tên, màu bìa, tiền tệ, ngân sách tuỳ chọn (tr. 63–64).
- **FR-F07-02** Mời qua link, QR hoặc tên người dùng Dán và chọn vai trò; hiển thị người chờ chấp nhận cùng quyền tương ứng (tr. 65).
- **FR-F07-03** Người được mời phải đăng nhập để tham gia (tr. 66).
- **FR-F07-04** Màn tham gia phải hiển thị người mời, ví, ngân sách, vai trò và thông báo riêng tư: chỉ khoản trong ví chung được chia sẻ, ví cá nhân vẫn riêng tư (tr. 66).
- **FR-F07-05** Người được mời chọn **Tham gia** để vào sổ ví chung, hoặc **Từ chối** (tr. 66).
- **FR-F07-06** Composer phải cho chọn giữa ví cá nhân và ví chung; khoản lưu vào ví đang chọn (tr. 67).
- **FR-F07-07** Nếu một danh mục thường thuộc ví chung, hệ thống hiển thị gợi ý **Chuyển**; trước khi người dùng chọn, nút lưu vẫn trỏ vào ví ban đầu. Hệ thống không được tự đổi ví (tr. 67).
- **FR-F07-08** Sổ ví chung phải hiển thị tổng tháng, mức dùng ngân sách, tổng mỗi người ghi, lọc theo người và trạng thái đồng bộ (tr. 68).
- **FR-F07-09** Hệ thống phải thực thi ma trận quyền ở trên.
- **FR-F07-10** Sửa đồng thời phải gộp theo từng trường: khác trường giữ cả hai; cùng trường giữ bản sửa sau (tr. 70).
- **FR-F07-11** Lịch sử phải chỉ rõ bản bị thay thế (kể cả bản sửa khi mất mạng), trường được giữ, và có hành động khôi phục số tiền trước đó (tr. 70).
- **FR-F07-12** Thông báo khoản mới và mốc ngân sách chung phụ thuộc tuỳ chọn cá nhân của từng thành viên (tr. 69, 71).
- **FR-F07-13** **Thành viên & cài đặt** cho quản lý lời mời, vai trò, ngân sách và thông báo theo quyền (tr. 71).
- **FR-F07-14** Chủ ví phải chuyển quyền trước khi rời ví (tr. 71).
- **FR-F07-15** Ví chung không thu tiền trước, không tự tính nợ và không làm lộ ví cá nhân.
- **FR-F07-16** Free có 1 ví chung; tạo ví thứ 2 mở luồng nâng cấp (tr. 63, 72–73).
- **FR-F07-17** Lời mời hết hạn, đổi quyền khi offline, xoá đối đầu với sửa, quy tắc xác định "sửa sau" giữa thiết bị: [TBD → OI-20, OI-21].

**Tiêu chí chấp nhận**

- **AC-F07-01** Cho hai người cùng ví chung. Thì không ai thấy khoản trong ví cá nhân của người kia. (FR-F07-04, FR-F07-15)
- **AC-F07-02** Cho người chỉ xem. Thì composer không cho lưu khoản vào ví chung đó. (FR-F07-09)
- **AC-F07-03** Cho thành viên mở khoản của người khác. Thì không sửa được. Cho chủ ví mở cùng khoản. Thì sửa được. (FR-F07-09)
- **AC-F07-04** Cho gợi ý **Chuyển** đang hiện. Khi lưu mà chưa nhấn **Chuyển**. Thì khoản vào ví ban đầu. (FR-F07-07)
- **AC-F07-05** Khi hai người sửa hai trường khác nhau của một khoản. Thì cả hai thay đổi được giữ. Khi sửa cùng một trường. Thì bản sửa sau được giữ và lịch sử hiện giá trị bị thay cùng hành động khôi phục. (FR-F07-10, FR-F07-11)
- **AC-F07-06** Cho chủ ví chưa chuyển quyền. Khi rời ví. Thì bị chặn và được yêu cầu chuyển quyền. (FR-F07-14)
- **AC-F07-07** Cho người dùng Free đã có 1 ví chung. Khi tạo ví thứ 2. Thì mở sheet nâng cấp. (FR-F07-16)
- **AC-F07-08** Khi người được mời chọn **Từ chối**. Thì họ không thấy sổ ví chung và lời mời không còn ở trạng thái chờ. (FR-F07-05)

```mermaid
sequenceDiagram
  actor O as Chủ ví
  actor M as Thành viên
  participant A1 as App của chủ ví
  participant A2 as App của thành viên
  participant SY as Kênh đồng bộ

  O->>A1: Tạo ví chung
  O->>A1: Mời, chọn vai trò
  A1->>SY: Tạo lời mời
  M->>A2: Mở link mời, đăng nhập
  A2-->>M: Người mời, quyền, thông báo riêng tư
  M->>A2: Tham gia
  A2->>SY: Chấp nhận lời mời
  M->>A2: Ghi khoản, chọn ví chung, xác nhận
  A2->>SY: Gửi khoản mới
  SY-->>A1: Đồng bộ khoản mới
  A1-->>O: Thông báo theo tuỳ chọn cá nhân
  par Hai người cùng sửa một khoản
    O->>A1: Sửa danh mục
    A1->>SY: Gửi thay đổi danh mục
  and
    M->>A2: Sửa số tiền
    A2->>SY: Gửi thay đổi số tiền
  end
  SY->>SY: Gộp theo trường, cùng trường giữ bản sửa sau
  SY-->>A1: Khoản đã gộp và lịch sử
  SY-->>A2: Khoản đã gộp và lịch sử
  opt Xem lịch sử
    M->>A2: Mở lịch sử khoản
    A2-->>M: Bản bị thay thế, trường được giữ, Khôi phục
  end
```

---

#### 3.2.8 F08 — Ngân sách & thống kê (tr. 6, 47–62)

**Mục tiêu:** đặt giới hạn chi, theo dõi tiến độ và kiểm tra nguyên nhân từ khoản gốc.

```mermaid
flowchart LR
  A["Người dùng cá nhân"]
  AI["Dịch vụ AI"]
  T["Bộ hẹn giờ"]
  IOS["iOS widget"]
  subgraph S["F08 Ngân sách & thống kê"]
    U43(["UC-43 Tạo và sửa ngân sách"])
    U44(["UC-44 Nhận cảnh báo ngân sách"])
    U45(["UC-45 Xem thống kê và drill-down"])
    U46(["UC-46 Xem insight và Vì sao"])
    U47(["UC-47 Hỏi Dán"])
    U48(["UC-48 Quản lý khoản định kỳ"])
    U49(["UC-49 Xuất dữ liệu"])
    U50(["UC-50 Cài đặt AI và riêng tư"])
    U51(["UC-51 Xem widget"])
    U52(["UC-52 Nâng cấp Pro"])
  end
  A --- U43
  A --- U44
  A --- U45
  A --- U46
  A --- U47
  A --- U48
  A --- U49
  A --- U50
  A --- U51
  U46 --- AI
  U47 --- AI
  T --- U48
  U51 --- IOS
  U46 -. "extend" .-> U43
  U52 -. "extend: Excel, insight tuần, ngân sách thứ 3" .-> U49
```

| UC | Tên | Tiền điều kiện | Kết quả |
|---|---|---|---|
| UC-43 | Tạo và sửa ngân sách | — | Ngân sách được lưu và theo dõi |
| UC-44 | Nhận cảnh báo ngân sách | Có ngân sách, bật cảnh báo | Cảnh báo ở composer và thông báo |
| UC-45 | Xem thống kê và drill-down | Có khoản đã xác nhận | Biểu đồ và khoản gốc |
| UC-46 | Xem insight và Vì sao | Có insight | Số liệu, kỳ so sánh, khoản làm căn cứ |
| UC-47 | Hỏi Dán | Còn lượt AI | Câu trả lời dựa trên sổ, có nguồn |
| UC-48 | Quản lý khoản định kỳ | — | Quy tắc được lưu; khoản đến hạn chờ xác nhận |
| UC-49 | Xuất dữ liệu | Trong giới hạn gói | File CSV hoặc Excel |
| UC-50 | Cài đặt AI và riêng tư | — | Mức dữ liệu gửi AI và lịch sử hỏi đáp được kiểm soát |
| UC-51 | Xem widget | Đã thêm widget | Thấy còn lại, phần trăm, ghi nhanh |

**Yêu cầu chức năng — Ngân sách**

- **FR-F08-01** Tạo ngân sách tổng hoặc theo danh mục với số tiền, chu kỳ tuần/tháng, ngày bắt đầu, cảnh báo 80%/100% và cộng dồn tuỳ chọn (tr. 48).
- **FR-F08-02** Khi đặt mức, hệ thống gợi ý từ trung bình 3 tháng, gồm cả phương án giảm chi; người dùng nhập được mức riêng (tr. 47–48).
- **FR-F08-03** Màn ngân sách phải hiển thị (tr. 47):
  - **FR-F08-03a** Đã dùng, hạn mức, phần trăm và còn lại.
  - **FR-F08-03b** Thời gian đã qua của chu kỳ so với tiến độ chi.
  - **FR-F08-03c** Mức chi/ngày gợi ý cho phần còn lại của chu kỳ.
  - **FR-F08-03d** Vượt mức theo danh mục và dự báo cuối kỳ.
  - **FR-F08-03e** Liên kết tới khoản gốc và tới sửa hạn mức.
- **FR-F08-04** Cảnh báo mốc phải xuất hiện trong composer và thông báo; mốc 80% chỉ báo một lần cho mỗi danh mục mỗi chu kỳ (tr. 49).
- **FR-F08-05** Ngân sách chỉ tính khoản đã xác nhận; khoản định kỳ chưa xác nhận không tăng tổng chi (BR-09).
- **FR-F08-06** Insight có thể dẫn tới sửa hạn mức hoặc tạo ngân sách gộp danh mục, ví dụ Ăn uống + Đồ uống theo tuần (tr. 55–56).
- **FR-F08-07** Loại trừ khoản định kỳ khỏi ngân sách là mặc định hay tuỳ chọn; ngân sách chồng lấp; làm tròn dự báo; nhắc lại mốc 100% hoặc sau khi sửa hạn mức: [TBD → OI-23].

**Yêu cầu chức năng — Thống kê, insight, Hỏi Dán**

- **FR-F08-08** Thống kê hỗ trợ kỳ tuần/tháng/năm/tuỳ chọn; có phân bố danh mục, cột theo ngày, so với kỳ trước tương đương; lọc theo ví, tag và trip (tr. 6, 60).
- **FR-F08-09** Chọn một điểm biểu đồ phải hiện ngày, tổng, số khoản, khoản lớn nhất và hành động mở ngày hoặc khoản gốc trong F03 (tr. 60).
- **FR-F08-10** Kỳ chưa trọn phải được phân biệt bằng hình ảnh, ví dụ cột gạch chéo (tr. 55).
- **FR-F08-11** Mỗi insight có câu nhận xét ngắn kèm số và ngày, **Vì sao?** với số liệu, kỳ so sánh và danh sách khoản làm căn cứ, một hành động tiếp theo, và nút bỏ qua/phản hồi (tr. 55–56).
- **FR-F08-12** Hỏi Dán phải hiển thị lượt AI còn lại trong ngày; câu trả lời nêu khoảng thời gian đã hiểu, phạm vi ví/danh mục, cách tính và liên kết khoản gốc (tr. 57).
- **FR-F08-13** Câu hỏi ngoài phạm vi (giá vàng, thị trường) nhận giải thích rằng Dán không tư vấn tài chính, kèm liên kết xem ngân sách (tr. 59).
- **FR-F08-14** Trạng thái **Thiếu dữ liệu** và **Hết lượt AI**: [TBD → OI-05].

**Yêu cầu chức năng — Khoản định kỳ**

- **FR-F08-15** Tạo quy tắc định kỳ với tên, số tiền, ví/danh mục, lặp tuần/tháng/năm, ngày trừ, tuỳ chọn số tiền biến động và nhắc trước; có mẫu sẵn như tiền nhà, điện, nước, internet, gym, Netflix, Spotify (tr. 51).
- **FR-F08-16** Đến hạn, khoản cố định chờ **Xác nhận đã trừ** hoặc **Bỏ qua kỳ này**; khoản biến động yêu cầu số tiền thật, có thể quét hoá đơn, kèm số tháng trước và trung bình gần đây làm tham khảo (tr. 52).
- **FR-F08-17** Khoản định kỳ chỉ vào sổ sau khi xác nhận (tr. 51–54).
- **FR-F08-18** Hệ thống gợi ý tạo quy tắc khi phát hiện khoản ghi tay lặp lại, ví dụ cùng số tiền nhà cùng ngày trong 3 tháng (tr. 54).
- **FR-F08-19** Với subscription có thể không dùng, hệ thống gợi ý thận trọng với **Nhắc tôi huỷ** hoặc **Vẫn dùng**; không coi thiếu dữ liệu nhật ký là bằng chứng không sử dụng (tr. 53, 55).

**Yêu cầu chức năng — Widget, xuất dữ liệu, riêng tư AI**

- **FR-F08-20** Widget màn hình chính/khoá hiển thị ngân sách còn lại, phần trăm, chi hôm nay, mức chi/ngày gợi ý và ghi nhanh bằng camera/giọng nói; có tuỳ chọn ẩn tiền, giữ phần trăm (tr. 50).
- **FR-F08-21** Xuất dữ liệu: chọn kỳ, định dạng CSV (UTF-8, dấu phẩy) hoặc Excel `.xlsx`, chọn cột (ngày, tiền, danh mục, ghi chú, ví, tag, trip, link ảnh sticker), xem trước rồi xuất. Excel có thêm sheet tổng hợp theo danh mục và ngày (tr. 61).
- **FR-F08-22** Free chỉ xuất CSV tháng hiện tại; lựa chọn rộng hơn thuộc Pro (tr. 61, 73).
- **FR-F08-23** Cài đặt AI & riêng tư có công tắc tổng, giọng, loại insight, mức dữ liệu gửi AI (số liệu tổng hợp mặc định; tuỳ chọn kèm ghi chú giao dịch), lượt còn lại và xoá lịch sử hỏi đáp (tr. 62).
- **FR-F08-24** Free có 2 ngân sách theo danh mục; insight tuần thuộc Pro. Insight Pro khác với biểu đồ và recap (tr. 73).
- **FR-F08-25** Thống kê cá nhân tính phần chia từ trip và mặc định không gồm ví chung (mục 2.10, phần C). Quy khoản chi của quỹ: [TBD → OI-19]. Quyền riêng tư của link ảnh khi xuất: [TBD → OI-25].

**Tiêu chí chấp nhận**

- **AC-F08-01** Cho ngân sách danh mục bật cảnh báo 80%. Khi mức dùng vượt 80% lần đầu trong chu kỳ. Thì có đúng một cảnh báo. Khi ghi thêm khoản trong cùng chu kỳ. Thì không có cảnh báo 80% thứ hai. (FR-F08-04)
- **AC-F08-02** Cho khoản định kỳ đến hạn chưa xác nhận. Thì tổng chi và mức dùng ngân sách không đổi. Khi chọn **Xác nhận đã trừ**. Thì cả hai tăng đúng số tiền. Khi chọn **Bỏ qua kỳ này**. Thì không đổi. (FR-F08-16, FR-F08-17)
- **AC-F08-03** Khi chọn một cột ngày trên biểu đồ. Thì tổng hiển thị khớp tổng của trang ngày đó trong F03. (FR-F08-09)
- **AC-F08-04** Khi mở **Vì sao?** của một insight. Thì danh sách khoản làm căn cứ cộng lại bằng con số trong insight. (FR-F08-11)
- **AC-F08-05** Khi hỏi về giá vàng. Thì hệ thống không đưa lời khuyên mua bán và có liên kết xem ngân sách. (FR-F08-13)
- **AC-F08-06** Cho người dùng Free. Thì xuất được CSV tháng hiện tại. Khi chọn Excel hoặc kỳ khác. Thì mở sheet nâng cấp. (FR-F08-22)
- **AC-F08-07** Cho widget bật ẩn tiền. Thì widget chỉ hiện phần trăm, không hiện số tiền. (FR-F08-20)
- **AC-F08-08** Cho người dùng Free đã có 2 ngân sách danh mục. Khi tạo cái thứ 3. Thì mở sheet nâng cấp. (FR-F08-24)
- **AC-F08-09** Khi xoá lịch sử hỏi đáp. Thì màn Hỏi Dán không còn câu hỏi cũ nào. (FR-F08-23)

```mermaid
sequenceDiagram
  actor U as Người dùng
  participant APP as Ứng dụng Dán
  participant B as Ngân sách
  participant L as Kho sổ
  participant AI as Dịch vụ AI
  participant N as Thông báo

  U->>APP: Tạo ngân sách
  APP->>L: Lấy trung bình 3 tháng
  L-->>APP: Mức gợi ý
  U->>APP: Nhập mức, chu kỳ, cảnh báo, lưu
  APP->>B: Lưu ngân sách
  U->>APP: Ghi khoản chi qua F02
  APP->>B: Cập nhật mức dùng
  alt Vừa chạm mốc 80% lần đầu trong chu kỳ
    B->>N: Gửi cảnh báo 80%
    B-->>APP: Cảnh báo trong composer
  else Chưa chạm mốc hoặc đã báo
    B-->>APP: Mức dùng và còn lại
  end
  U->>APP: Mở Thống kê, chọn kỳ và bộ lọc
  APP->>L: Tổng hợp theo danh mục và ngày
  L-->>APP: Số liệu biểu đồ
  U->>APP: Chọn một cột
  APP-->>U: Ngày, tổng, số khoản, khoản lớn nhất
  U->>APP: Mở insight, chọn Vì sao
  APP-->>U: Số liệu, kỳ so sánh, khoản làm căn cứ
  opt Hỏi Dán
    U->>APP: Nhập câu hỏi
    APP->>AI: Gửi câu hỏi và số liệu theo mức riêng tư, trừ 1 lượt
    AI-->>APP: Câu trả lời
    APP-->>U: Trả lời, cách tính, liên kết khoản gốc
  end
  U->>APP: Sửa hạn mức từ insight
  APP->>B: Cập nhật ngân sách
```

---

#### 3.2.9 Gói Free/Pro và nâng cấp (tr. 19, 63, 72–79)

**UC-52 Nâng cấp Pro** mở rộng các use case bị giới hạn gói.

| Quyền lợi | Free | Pro |
|---|---|---|
| AI tính lượt: ảnh, câu phức tạp, câu hỏi | 5 lượt/ngày | Không giới hạn |
| Tách món hoá đơn | Không; vẫn lưu được tổng | Có |
| Ví chung, trip, quỹ đang hoạt động | 1 mỗi loại | Không giới hạn |
| Ngân sách theo danh mục | 2 | Không giới hạn |
| Insight tuần | Không | Có |
| Xuất dữ liệu | CSV tháng hiện tại | Mọi kỳ; Excel có tổng hợp |
| Giao diện và sticker cao cấp | 3 lựa chọn cơ bản | Tất cả |

Giá trong mockup (ví dụ thiết kế): tháng 39.000đ; năm 299.000đ có 7 ngày dùng
thử; trọn đời 799.000đ; sinh viên 149.000đ/năm, xác minh lại hằng năm.

- **FR-PRO-01** Phân tích trên máy và câu hỏi đơn giản trên máy không tốn lượt AI.
- **FR-PRO-02** Có 5 điểm mở nâng cấp: hết lượt AI, tách món hoá đơn, xuất Excel, ví chung thứ 2, sticker/giao diện cao cấp.
- **FR-PRO-03** Sheet nâng cấp phải giải thích đúng tính năng đang bị chặn và giữ một đường miễn phí thay thế (tr. 72).
- **FR-PRO-04** Màn gói phải hiển thị so sánh gói, giá, ngày hết dùng thử, giá gia hạn và lời nhắc (tr. 73).
- **FR-PRO-05** Mua hàng dùng xác nhận của hệ điều hành (tr. 76).
- **FR-PRO-06** Mua thành công phải quay lại đúng tác vụ đang bị chặn với dữ liệu sẵn có (tr. 77).
- **FR-PRO-07** Huỷ nâng cấp phải giữ bản nháp khoản chi và đường lưu miễn phí.
- **FR-PRO-08** Quảng cáo có thưởng: khoảng 30 giây cho 3 lượt AI, tối đa 2 lần/ngày; không có quảng cáo trong sổ hay khi đang ghi (tr. 74).
- **FR-PRO-09** Xác minh sinh viên: email trường hợp lệ → mã 6 số → giá ưu đãi (tr. 75).
- **FR-PRO-10** Khôi phục giao dịch mua qua tài khoản App Store gốc; quản lý/huỷ qua App Store (tr. 78).
- **FR-PRO-11** Trong thời gian dùng thử, hiển thị mức sử dụng và nhắc 2 ngày trước khi tính phí, với lựa chọn giữ gói năm, đổi sang tháng hoặc huỷ gia hạn (tr. 78–79).
- **FR-PRO-12** Trạng thái mua lỗi/đang chờ, điều kiện dùng thử, hành vi khi Pro hết hạn (nhóm, ngân sách, giao diện vượt giới hạn): [TBD → OI-26]. Hạ gói không được xoá dữ liệu người dùng.
- **FR-PRO-13** Bảng quyền lợi giới hạn Free ở 1 trip và 1 quỹ đang hoạt động, nhưng mockup không có điểm mở nâng cấp khi tạo trip hoặc quỹ thứ 2 (chỉ có cho ví chung thứ 2). Hành vi tại giới hạn này: [TBD → OI-34].
- **FR-PRO-14** Recap thuộc Free hay Pro: [TBD → OI-12].

**Rủi ro kinh doanh cần PO xem xét (OI-35):** gói trọn đời 799.000đ trả một lần
đi kèm AI không giới hạn, tức chi phí AI lặp lại không có trần trên doanh thu
một lần. Quảng cáo có thưởng thêm một bên thứ ba vào sản phẩm đặt nặng riêng tư.

**Tiêu chí chấp nhận**

- **AC-PRO-01** Cho người dùng mở nâng cấp từ tách món. Khi mua thành công. Thì quay lại đúng hoá đơn đó với dữ liệu quét còn nguyên. (FR-PRO-06)
- **AC-PRO-02** Khi huỷ ở hộp xác nhận mua. Thì bản nháp khoản chi còn nguyên và đường lưu miễn phí vẫn dùng được. (FR-PRO-07)
- **AC-PRO-03** Cho người dùng đã xem 2 quảng cáo có thưởng trong ngày. Thì không còn lựa chọn xem quảng cáo thứ 3. (FR-PRO-08)
- **AC-PRO-04** Cho người dùng Free hết 5 lượt AI. Khi nhập câu đơn giản. Thì vẫn ghi được. (FR-PRO-01)
- **AC-PRO-05** Khi Pro hết hạn. Thì không bản ghi nào của người dùng bị xoá. (FR-PRO-12)

---

### 3.3 Yêu cầu dữ liệu

#### 3.3.1 ERD

ERD ở mức khái niệm/logic. Tên thực thể và thuộc tính không phải lược đồ cơ sở
dữ liệu đã chọn. Kiểu `money` là số tiền chính xác kèm tiền tệ.

```mermaid
erDiagram
  USER ||--|| PREFERENCE : "có"
  USER ||--|| ENTITLEMENT : "có"
  USER ||--o{ WALLET : "sở hữu"
  USER ||--o{ CATEGORY_RULE : "đã dạy"
  USER ||--o{ AI_QUERY : "hỏi"
  USER ||--o{ BUDGET : "đặt"
  USER ||--o{ RECURRING_RULE : "tạo"
  USER ||--o{ RECAP : "nhận"
  USER ||--o{ INSIGHT : "nhận"
  USER ||--o{ JOURNAL_PAGE : "có"

  WALLET ||--o{ WALLET_MEMBER : "gồm"
  USER ||--o{ WALLET_MEMBER : "tham gia"
  WALLET |o--o{ EXPENSE : "chứa"
  WALLET ||--o{ BUDGET : "áp dụng"

  CATEGORY ||--o{ EXPENSE : "phân loại"
  EXPENSE ||--o{ EXPENSE_MEDIA : "đính kèm"
  EXPENSE ||--o{ RECEIPT_ITEM : "gồm món"
  EXPENSE }o--o{ TAG : "gắn"
  EXPENSE ||--o{ EDIT_HISTORY : "có lịch sử"
  EXPENSE ||--o{ EXPENSE_ALLOCATION : "chia cho"
  EXPENSE ||--o| STICKER_PLACEMENT : "hiện bằng"
  JOURNAL_PAGE ||--o{ STICKER_PLACEMENT : "sắp xếp"

  TRIP ||--o{ TRIP_MEMBER : "gồm"
  USER |o--o{ TRIP_MEMBER : "là"
  TRIP ||--o{ EXPENSE : "ghi nhận"
  TRIP_MEMBER ||--o{ EXPENSE_ALLOCATION : "chịu"
  TRIP_MEMBER ||--o{ EXPENSE : "đã trả"
  TRIP ||--o{ DEBT : "kết toán thành"
  TRIP ||--o{ MISSING_REPORT : "bị báo thiếu"
  TRIP_MEMBER ||--o{ MISSING_REPORT : "báo"
  TRIP_MEMBER ||--o{ DEBT : "phải trả hoặc được nhận"
  DEBT ||--o{ REPAYMENT : "được trả bằng"
  USER ||--o| PAYOUT_ACCOUNT : "nhận tiền qua"
  TRIP_MEMBER ||--o| PAYOUT_ACCOUNT : "người chỉ tên nhận qua"

  FUND ||--o{ FUND_MEMBER : "gồm"
  USER ||--o{ FUND_MEMBER : "là"
  FUND ||--|{ FUND_PERIOD : "có kỳ"
  FUND |o--o| TRIP : "liên kết"
  FUND_PERIOD ||--o{ CONTRIBUTION : "thu"
  FUND_MEMBER ||--o{ CONTRIBUTION : "góp"
  FUND_PERIOD ||--o{ EXPENSE : "chi"
  FUND_PERIOD ||--o{ FUND_ADVANCE : "nợ hoàn"
  FUND_MEMBER ||--o{ FUND_ADVANCE : "ứng"
  EXPENSE ||--o| FUND_ADVANCE : "tạo"
  FUND_PERIOD ||--o{ FUND_REFUND : "hoàn"
  FUND_MEMBER ||--o{ FUND_REFUND : "nhận"

  INVITATION }o--o| WALLET : "mời vào"
  INVITATION }o--o| TRIP : "mời vào"
  INVITATION }o--o| FUND : "mời vào"

  BUDGET }o--o{ CATEGORY : "phạm vi"
  RECURRING_RULE ||--o{ RECURRING_OCCURRENCE : "sinh kỳ"
  RECURRING_OCCURRENCE ||--o| EXPENSE : "xác nhận thành"
  INSIGHT }o--o{ EXPENSE : "căn cứ"
  RECAP }o--o| TRIP : "tổng kết"
  RECAP }o--o| FUND : "tổng kết"

  USER {
    string id PK
    string display_name
    string username "chỉ cần khi cộng tác"
    boolean signed_in "bắt buộc khi tạo hoặc vào nhóm"
  }
  PREFERENCE {
    string user_id FK
    enum tone "Lầy, Nghiêm túc, Tắt"
    string main_currency
    time reminder_time
    string goals
    boolean ai_enabled
    enum ai_data_level "tổng hợp, kèm ghi chú"
  }
  ENTITLEMENT {
    string user_id FK
    enum plan "Free, Pro"
    enum billing "tháng, năm, trọn đời, sinh viên"
    date trial_end
    int ai_credits_left_today
  }
  WALLET {
    string id PK
    string owner_id FK
    enum type "cá nhân, chung"
    string name
    string currency
    string cover_color
  }
  WALLET_MEMBER {
    string wallet_id FK
    string user_id FK
    enum role "chủ ví, thành viên, chỉ xem"
  }
  INVITATION {
    string id PK
    enum target_type "ví chung, trip, quỹ"
    enum channel "link, QR, Zalo, username"
    enum role
    datetime expires_at
    enum status "chờ, chấp nhận, từ chối, hết hạn"
  }
  CATEGORY {
    string id PK
    string name
  }
  TAG {
    string id PK
    string name
  }
  CATEGORY_RULE {
    string user_id FK
    string keyword
    string category_id FK
  }
  EXPENSE {
    string id PK
    string wallet_id FK "trống nếu người chỉ tên trả hoặc trả bằng quỹ"
    string category_id FK
    string creator_id FK
    string trip_id FK "tuỳ chọn"
    string fund_period_id FK "tuỳ chọn"
    string payer_member_id FK "trip"
    string name
    money amount
    datetime spent_at
    string payment_method
    string note
    enum source "chữ, giọng nói, ảnh, hoá đơn, định kỳ"
    enum fund_source "trả bằng quỹ, ứng trước"
    enum status "nháp, đã xác nhận"
    enum sync_state "đã đồng bộ, chờ đồng bộ"
  }
  EXPENSE_MEDIA {
    string id PK
    string expense_id FK
    enum kind "ảnh gốc, sticker, hoá đơn"
  }
  RECEIPT_ITEM {
    string id PK
    string expense_id FK
    string description
    int quantity
    money line_amount
    string category_id FK
  }
  JOURNAL_PAGE {
    string id PK
    string user_id FK
    date day
    string title
    enum background "chấm, kẻ ô, kraft, trơn"
  }
  STICKER_PLACEMENT {
    string page_id FK
    string expense_id FK
    float x
    float y
    float rotation
    float scale
  }
  EDIT_HISTORY {
    string id PK
    string expense_id FK
    string actor_id FK
    string field
    string old_value
    string new_value
    datetime edited_at
    boolean superseded
  }
  TRIP {
    string id PK
    string owner_id FK
    string name
    date start_date
    date end_date
    string currency
    money budget
    enum status "đang mở, đang kiểm tra, đã khoá, đã quyết toán"
    int review_round "tối đa 3"
  }
  MISSING_REPORT {
    string id PK
    string trip_id FK
    string member_id FK
    string description
    money estimated_amount
    int review_round
    enum status "chờ, đã bổ sung, bị từ chối, chưa xử lý khi khoá"
    string reject_reason
  }
  TRIP_MEMBER {
    string id PK
    string trip_id FK
    string user_id FK "trống nếu chỉ tên"
    string display_name
    string web_link_token "chỉ người chỉ tên"
    datetime web_link_expires_at
  }
  PAYOUT_ACCOUNT {
    string id PK
    string user_id FK "trống nếu của người chỉ tên"
    string trip_member_id FK "trống nếu của người dùng"
    string bank
    string account_number
    string holder_name
  }
  EXPENSE_ALLOCATION {
    string expense_id FK
    string member_id FK
    money share
    string receipt_item_id FK "khi chia theo món"
  }
  DEBT {
    string id PK
    string trip_id FK "trống nếu chia lẻ"
    string from_member_id FK
    string to_member_id FK
    money amount
    enum status "chờ, đã báo trả, trả một phần, đã trả"
    int reminders_sent
    boolean auto_remind
  }
  REPAYMENT {
    string id PK
    string debt_id FK
    money amount
    datetime reported_at "người trả báo"
    string reported_by FK
    datetime confirmed_at "người nhận xác nhận"
    string confirmed_by FK
    boolean by_proxy "chủ trip làm thay người chỉ tên"
  }
  FUND {
    string id PK
    string treasurer_id FK
    string name
    enum kind "một lần, định kỳ"
    string bank_account
    money low_balance_threshold
    string linked_trip_id FK
  }
  FUND_MEMBER {
    string id PK
    string fund_id FK
    string user_id FK "bắt buộc hay không tuỳ OI-36"
    string display_name
    enum role
  }
  FUND_PERIOD {
    string id PK
    string fund_id FK
    date opens_at
    date due_at
    money carryover
    enum status "đang mở, đã quyết toán"
  }
  CONTRIBUTION {
    string id PK
    string period_id FK
    string member_id FK
    money amount_due
    money amount_paid
    enum status "chưa góp, chờ xác nhận, đã góp"
    string proof
  }
  FUND_ADVANCE {
    string id PK
    string period_id FK
    string member_id FK
    string expense_id FK
    money amount
    boolean reimbursed
  }
  FUND_REFUND {
    string id PK
    string period_id FK
    string member_id FK
    money amount
    enum status
  }
  BUDGET {
    string id PK
    string user_id FK
    string wallet_id FK "ví chung nếu có"
    enum scope "tổng, danh mục, gộp danh mục"
    money limit
    enum cycle "tuần, tháng"
    date cycle_start
    boolean alert_80
    boolean alert_100
    boolean rollover
    boolean alerted_80_this_cycle
  }
  RECURRING_RULE {
    string id PK
    string user_id FK
    string name
    money amount
    boolean variable_amount
    enum repeat "tuần, tháng, năm"
    date next_due
    int remind_days_before
  }
  RECURRING_OCCURRENCE {
    string id PK
    string rule_id FK
    date due_date
    enum status "chờ xác nhận, đã xác nhận, bỏ qua"
    string expense_id FK
  }
  RECAP {
    string id PK
    string user_id FK
    enum kind "tuần, tháng, năm, trip, quỹ"
    date period_start
    date period_end
  }
  INSIGHT {
    string id PK
    string user_id FK
    string observation
    string explanation
    boolean dismissed
  }
  AI_QUERY {
    string id PK
    string user_id FK
    string question
    string answer
    datetime asked_at
  }
```

**Giả định của ERD cần xác nhận:**

- Các thực thể `CATEGORY_RULE`, `FUND_REFUND`, `RECURRING_OCCURRENCE`,
  `AI_QUERY`, `STICKER_PLACEMENT` và mọi thuộc tính là suy ra từ flow, không có
  trong mockup.
- `FUND_MEMBER` gắn với `USER`: đúng nếu mọi thành viên quỹ phải có app. Nếu
  quỹ cho thành viên chỉ tên như trip thì quan hệ này thành tuỳ chọn (OI-36).
- Khoản trip không nằm trong ví cá nhân nào; chi tiêu cá nhân từ trip là phần
  chia, suy ra từ `EXPENSE_ALLOCATION` (mục 2.10, phần C).

#### 3.3.2 Mô tả thực thể

| Thực thể | Trách nhiệm |
|---|---|
| USER | Người dùng; ghi chi cá nhân không cần đăng nhập, cộng tác thì cần |
| PREFERENCE | Giọng, tiền tệ, nhắc nhở, mục tiêu, cài đặt AI và riêng tư |
| ENTITLEMENT | Gói, dùng thử, lượt AI còn lại |
| WALLET | Ví cá nhân hoặc ví chung. Khoản chi cá nhân và khoản ví chung luôn thuộc một ví. Khoản trip do người chỉ tên trả và khoản trả bằng quỹ không gắn ví nào. Ví không có số dư (xem 2.7) |
| WALLET_MEMBER | Vai trò của người dùng trong ví chung |
| INVITATION | Lời mời vào ví chung, trip hoặc quỹ; có kênh, vai trò, hạn |
| CATEGORY, TAG | Phân loại và nhãn của khoản chi |
| CATEGORY_RULE | Điều chỉnh danh mục hệ thống đã học từ người dùng |
| EXPENSE | Khoản chi; mang ngữ cảnh trip (người trả) hoặc quỹ (nguồn tiền) nếu có |
| EXPENSE_MEDIA | Ảnh gốc, sticker, ảnh hoá đơn |
| RECEIPT_ITEM | Món trong hoá đơn; dùng cho tách món và chia theo món |
| JOURNAL_PAGE | Trang nhật ký của một ngày: tiêu đề, nền |
| STICKER_PLACEMENT | Vị trí, góc xoay, tỉ lệ của sticker; chỉ là cách trình bày khoản chi |
| EDIT_HISTORY | Thay đổi theo trường, người sửa, thứ tự, bản bị thay thế |
| TRIP, TRIP_MEMBER | Chuyến đi và thành viên; thành viên chỉ tên không gắn USER |
| EXPENSE_ALLOCATION | Phần chia của một thành viên trong một khoản chi |
| DEBT, REPAYMENT | Khoản chuyển cần trả sau kết toán hoặc chia lẻ, và các lần trả; ghi cả bước báo trả, bước xác nhận và việc làm thay |
| PAYOUT_ACCOUNT | Tài khoản nhận tiền của người dùng, hoặc của người chỉ tên do chủ trip nhập; nguồn tạo VietQR |
| MISSING_REPORT | Báo thiếu khoản trong vòng kiểm tra: nội dung, vòng, kết quả xử lý của chủ trip |
| FUND, FUND_PERIOD, FUND_MEMBER | Quỹ, kỳ quỹ (quỹ một lần có một kỳ) và thành viên |
| CONTRIBUTION | Khoản góp theo kỳ, có trạng thái và bằng chứng |
| FUND_ADVANCE | Nghĩa vụ quỹ hoàn cho người ứng trước |
| FUND_REFUND | Khoản hoàn dư cho thành viên khi quyết toán |
| BUDGET | Hạn mức theo phạm vi và chu kỳ, trạng thái cảnh báo |
| RECURRING_RULE, RECURRING_OCCURRENCE | Quy tắc định kỳ và từng kỳ đến hạn chờ xác nhận |
| RECAP, INSIGHT, AI_QUERY | Tổng kết, nhận xét có căn cứ, lịch sử hỏi đáp |

#### 3.3.3 Quy tắc nghiệp vụ và bất biến

- **BR-01** Mọi phép tính sổ dùng số học chính xác, không dùng số thực dấu phẩy động. Phần chia lẻ giữ dạng phân số chính xác cho tới lúc kết toán. Tỷ giá và đa tiền tệ: [TBD → OI-15].
- **BR-02** Tổng phần chia của các thành viên phải bằng tổng khoản chi. Trước kết toán, đẳng thức này tính trên số chính xác chưa làm tròn.
- **BR-15** Làm tròn chỉ xảy ra một lần, lúc kết toán: phần chia của mỗi thành viên làm tròn xuống tới đồng; chủ trip chịu phần dư. Sau làm tròn, tổng phần chia vẫn bằng tổng chi và tổng số dư ròng vẫn bằng 0.
- **BR-03** Tổng các khoản tách từ hoá đơn phải bằng tổng hoá đơn gốc đã xác nhận.
- **BR-04** Trong trip: `số dư ròng = tổng đã trả − tổng phần chia`; tổng số dư ròng của mọi thành viên bằng 0. Dương là được nhận, âm là cần trả.
- **BR-05** Tổng phải thu của trip bằng tổng phải trả.
- **BR-06** Khoản chuyển kết toán làm giảm nợ; không phải khoản tiêu dùng mới.
- **BR-07** Góp quỹ và hoàn quỹ là dịch chuyển tiền, không phải mua sắm.
- **BR-08** Khoản ứng trước tạo nghĩa vụ của quỹ và không được trừ tiền mặt quỹ hai lần.
- **BR-09** Khoản định kỳ chờ xác nhận và khoản góp chưa xác nhận không làm tăng chi đã xác nhận hay tiền quỹ khả dụng.
- **BR-10** Sticker là cách trình bày khoản chi, không phải bản ghi chi tiêu mới.
- **BR-11** Gộp đồng bộ và thử lại giao dịch mua không được nhân đôi khoản chi hay khoản góp.
- **BR-12** Khi quyết toán quỹ dư: hoàn ứng trước, sau đó mới chia phần dư theo tỷ lệ thực góp.
- **BR-13** Chỉ khoản đã được người dùng xác nhận mới vào sổ.
- **BR-14** Chi tiêu cá nhân từ trip là phần chia, không phải số đã trả; khoản trip chỉ có một bản và các màn hình cá nhân liên kết tới nó (mục 2.10, phần C). Quy khoản chi của quỹ về từng thành viên: [TBD → OI-19].

Ví dụ kiểm chứng BR-04 theo `plan.md` (3 ticket, 6 người):

| Người | Đã trả | Phần chia | Số dư ròng |
|---|---|---|---|
| A | 400 | 300 | +100 |
| B | 0 | 100 | −100 |
| C | 0 | 100 | −100 |
| D | 0 | 400 | −400 |
| E | 1.300 | 700 | +600 |
| F | 0 | 100 | −100 |
| **Tổng** | **1.700** | **1.700** | **0** |

Một cách chuyển hợp lệ: B → A 50 và B → E 50; C → A 50 và C → E 50; D → E 400;
F → E 100.

---

### 3.4 Yêu cầu phi chức năng

Chỉ số đo được chưa có trong tài liệu nguồn nên để TBD (OI-28).

**Riêng tư và bảo mật**

> Phạm vi của từng lời hứa riêng tư đã được viết lại ở mục 2.10, phần B (PV-01
> tới PV-08). Câu chữ hiển thị cho người dùng vẫn phải qua rà soát pháp lý
> trước khi phát hành (OI-40).

- **NFR-PRI-01** Dữ liệu cá nhân (không thuộc nhóm nào) lưu trên máy và iCloud của người dùng.
- **NFR-PRI-02** Tách nền ảnh món/đồ vật và chuyển giọng nói thành chữ phải chạy trên máy.
- **NFR-PRI-03** Ảnh món/đồ vật không rời máy; ảnh hoá đơn có thể được gửi đi để trích thông tin giao dịch.
- **NFR-PRI-04** Dữ liệu gửi AI mặc định là số liệu tổng hợp; ghi chú giao dịch chỉ gửi khi người dùng bật.
- **NFR-PRI-05** Dữ liệu gửi AI không được dùng để huấn luyện AI.
- **NFR-PRI-06** Tham gia ví chung không làm lộ ví cá nhân.
- **NFR-PRI-07** Quảng cáo có thưởng không dùng dữ liệu chi tiêu hay định danh quảng cáo.
- **NFR-PRI-08** Email sinh viên chỉ dùng để xác minh.
- **NFR-PRI-09** Người dùng xoá được lịch sử hỏi đáp.
- **NFR-PRI-11** Xoá toàn bộ dữ liệu, xoá tài khoản cộng tác, thời hạn lưu giữ, và số phận dữ liệu nhóm khi một thành viên xoá tài khoản: [TBD → OI-37].
- **NFR-PRI-12** Tuân thủ quy định bảo vệ dữ liệu cá nhân của Việt Nam và quy định App Store về gói thuê bao, dùng thử và quảng cáo có thưởng: [TBD → OI-40].
- **NFR-PRI-10** Ảnh sticker, tên thành viên và số tài khoản không được gửi cho AI. Cụm "không rời máy" không được dùng cho dữ liệu nhóm (PV-02).
- **NFR-PRI-13** Dữ liệu nhóm lưu trên máy chủ Dán và chỉ thành viên của nhóm đó xem được (mục 2.10, phần B).
- **NFR-PRI-14** Tài khoản nhận tiền chỉ hiện cho người đang nợ chủ tài khoản trong cùng trip (FR-F05-26d).
- **NFR-PRI-15** Dữ liệu nhóm và tài khoản nhận tiền phải được mã hoá khi truyền và khi lưu (PV-04).
- **NFR-PRI-16** Trước lần đầu tạo hoặc vào nhóm, ứng dụng phải nói rõ dữ liệu nhóm lưu ở máy chủ Dán và ai xem được (PV-03).

Tiêu chí chấp nhận cho riêng tư:

- **AC-PRI-01** Cho người dùng chưa từng vào nhóm nào. Khi tạo trip hoặc chấp nhận lời mời lần đầu. Thì thấy màn giải thích dữ liệu nhóm lưu ở máy chủ Dán và ai xem được, trước khi trip được tạo hoặc tham gia. (PV-03, NFR-PRI-16)
- **AC-PRI-02** Khi người dùng xoá tài khoản nhận tiền. Thì người đang nợ họ không còn thấy thông tin ngân hàng hay VietQR của họ. (PV-05)
- **AC-PRI-03** Cho thành viên M có phần chia trong một trip. Khi M xoá tài khoản Dán. Thì trong trip đó M hiện như người chỉ tên với tên cũ, và số dư của các thành viên khác không đổi. (PV-06)
- **AC-PRI-04** Cho người dùng chỉ ghi khoản cá nhân. Thì không nội dung chi tiêu nào của họ (tên khoản, số tiền, ảnh, ghi chú) nằm trên máy chủ Dán. Số liệu sử dụng theo PV-09 không tính là nội dung chi tiêu. (PV-01, PV-09, NFR-PRI-01)

**Minh bạch AI**

- **NFR-AI-01** Giao diện phải phân biệt xử lý trên máy với AI tính lượt và hiển thị lượt còn lại.
- **NFR-AI-02** Hệ thống phải hiển thị mức chưa chắc chắn trước khi lưu.
- **NFR-AI-03** Mọi con số insight và câu trả lời phải truy được về khoản gốc và cách tính.

**Hoạt động ngoại tuyến và đồng bộ**

- **NFR-OFF-01** Ghi chi cá nhân bằng câu đơn giản phải dùng được khi không có mạng (xử lý trên máy).
- **NFR-OFF-02** Bản sửa khi mất mạng phải được gộp theo trường khi có mạng lại, với lịch sử hiển thị bản bị thay thế.
- **NFR-OFF-03** Với trip: khoản ghi khi mất mạng ở trạng thái **Chờ đồng bộ**, tự gửi khi có mạng và không trùng lặp (FR-F05-30). AI không khả dụng và xung đột ví chung: [TBD → OI-05, OI-21].

**Độ chính xác và tin cậy**

- **NFR-ACC-01** Tuân thủ BR-01 tới BR-13 ở mọi màn hình hiển thị tổng.
- **NFR-REL-01** Một hành động lưu chỉ cập nhật sổ một lần; hoàn tác đảo lại đúng khoản và tổng liên quan.
- **NFR-REL-02** Hạ gói hay hết hạn Pro không được xoá bản ghi của người dùng.

**Khả năng sử dụng và tiếp cận**

- **NFR-USE-01** Người mới ghi được khoản đầu tiên mà không cần đăng ký, không cần cấp quyền camera.
- **NFR-USE-02** Ví, ngày, người trả và ngữ cảnh chia phải luôn hiển thị khi ghi.
- **NFR-USE-03** Nhắc nhở không lặp lại gây phiền: cảnh báo 80% một lần mỗi danh mục mỗi chu kỳ; nhắc nợ tối đa 3 lần.
- **NFR-A11Y-01** Vùng chạm đạt kích thước tối thiểu của hệ thống; hỗ trợ Dynamic Type.
- **NFR-A11Y-02** Tổng tiền đọc được ở cỡ chữ lớn, không bị cắt.
- **NFR-A11Y-03** Có nhãn VoiceOver cho sticker, ô lịch, biểu đồ và thanh ngân sách.
- **NFR-A11Y-04** Không chỉ dựa vào màu, hình sticker hay hướng cột để truyền nghĩa.
- **NFR-A11Y-05** Có nút thay thế cho thao tác giữ lâu, giữ để nói và cử chỉ sticker.
- **NFR-A11Y-06** Tôn trọng Reduce Motion cho hiệu ứng sticker và chuyển trang recap.

**Bản địa hoá**

- **NFR-L10N-01** Giao diện tiếng Việt; hiểu cách viết tiền kiểu Việt (`35k`, `4tr5`, `1tr25`); định dạng `35.000đ`.
- **NFR-L10N-02** Tuần bắt đầu từ Thứ Hai.

**Hiệu năng, sẵn sàng, dung lượng**

Các con số dưới đây là mục tiêu khởi điểm cho bản đầu, do người soạn đề ra theo
uỷ quyền của PO. Chưa có phép đo nào đứng sau; kỹ thuật phải xác nhận tính khả thi.

- **NFR-PERF-01** Phân tích một câu đơn giản trên máy: bản xem trước hiện trong 300 ms ở phân vị 95.
- **NFR-PERF-02** Mở một trip đã từng mở: nội dung hiện trong 1 giây ở phân vị 95, kể cả khi không có mạng.
- **NFR-PERF-03** Khoản mới của một thành viên hiện ở máy thành viên khác trong 5 giây ở phân vị 95, **khi ứng dụng ở máy kia đang mở trên màn hình và có mạng**. Khi ứng dụng ở nền hoặc đã đóng, dữ liệu cập nhật ở lần mở kế tiếp; thông báo đẩy là nỗ lực tốt nhất, không có cam kết thời gian, vì hệ điều hành không bảo đảm thời điểm giao.
- **NFR-PERF-04** Link web cá nhân hiển thị xong nội dung chính trong 2 giây ở phân vị 95 trên mạng di động 4G. Trang không nặng quá 200 KB.
- **NFR-PERF-06** Các ngưỡng trên đo trên đời máy cũ nhất chạy được iOS 17, với trip có tới 50 thành viên và 2.000 khoản chi. Trip vượt giới hạn này không được hỗ trợ ở bản đầu.
- **NFR-AVAIL-01** Dịch vụ đồng bộ trip và link web sẵn sàng 99,5% mỗi tháng.
- **NFR-REL-03** Tỷ lệ phiên không bị treo hoặc thoát đột ngột: từ 99,5% trở lên.
- **NFR-ENV-01** Phiên bản iOS tối thiểu của bản đầu: iOS 17.
- **NFR-REL-04** Mốc 24 giờ kiểm tra, mốc nhắc nợ 3 ngày và hạn link tính theo giờ của máy chủ. Trip phải khoá đúng hạn kể cả khi không ai mở ứng dụng.
- **NFR-REL-05** Dữ liệu trip là sổ tiền của người dùng nên phải có sao lưu: mất tối đa 1 giờ dữ liệu gần nhất, khôi phục dịch vụ trong 4 giờ.
- **NFR-REL-06** Mọi yêu cầu ghi từ máy người dùng phải mang mã định danh do máy tạo, để gửi lại không tạo bản ghi trùng (BR-11).
- **NFR-AVAIL-02** Mức sẵn sàng ở NFR-AVAIL-01 đo bằng phép thử từ bên ngoài, mỗi phút một lần.
- **NFR-PERF-05** Thời gian phản hồi của AI và hiệu năng các flow ngoài bản đầu: [TBD → OI-28].

---

## 4. Vấn đề còn mở (Open Issues)

OI-01 tới OI-33 lấy từ phần **Cần chốt** của `FLOWS.md` và mục 14 của
`DESIGN.md`. OI-34 tới OI-42 phát sinh từ review của PO trên bản 0.1. Tài liệu
này không tự quyết thay.

| Mã | Phạm vi | Vấn đề cần chốt |
|---|---|---|
| OI-01 | Chung | **Đã chốt 2026-11-14:** cá nhân không cần tài khoản; nhóm phải đăng nhập bằng Sign in with Apple; người chỉ tên dùng link web cá nhân (mục 2.10, phần A) |
| OI-02 | F01 | Luồng khôi phục dữ liệu "Tôi đã dùng Dán trên máy khác" |
| OI-03 | F01 | Điểm đến sau khi bỏ qua ghi lần đầu |
| OI-04 | F01, F02 | Trạng thái khi iOS từ chối camera/micro/thông báo; nhập từ thư viện ảnh và file |
| OI-05 | F02, F08 | **Đã chốt 2026-11-14 cho bản đầu:** ghi khoản trip khi mất mạng (FR-F05-30). Còn mở cho bản sau: lỗi nhận diện, tổng độ tin cậy thấp, hết lượt AI, thiếu dữ liệu, múi giờ đặt lại lượt |
| OI-06 | F02 | Câu nhập mơ hồ như `cà phê tuần này`: ghi hay hỏi |
| OI-07 | F02 | Bước xác nhận cho ảnh chuyển khoản; cách đọc PDF và xử lý lỗi |
| OI-08 | F02 | Thời hạn hoàn tác; hoàn tác có xoá thông tin đã học không |
| OI-09 | F03 | **AI xếp lại** có tốn lượt AI không; giới hạn kéo/kích thước sticker |
| OI-10 | F03 | Màn kết quả tìm kiếm và quy tắc khớp |
| OI-11 | F03 | Ngày trống, lọc không có kết quả, xác nhận xoá, lưu/huỷ khi sửa, quy tắc nhân bản, cập nhật số liệu khi chuyển khoản sang trip |
| OI-12 | F04 | Đủ 6 trang recap tuần; nội dung recap tháng/năm/ngày; điều kiện Free/Pro; xuất lỗi; máy không có ứng dụng nhận chia sẻ |
| OI-13 | F01, F04 | Quan hệ giữa "3 ngày liên tiếp" trong checklist và "ít nhất 5 khoản trong tuần" |
| OI-14 | F05 | **Đã chốt 2026-11-14:** chỉ xem, không chỉnh sửa từ lúc gửi kiểm tra (FR-F05-23); có báo thiếu khoản thì chưa kết thúc trip được (FR-F05-24). Bản 0.8: báo thiếu gom đủ 24 giờ; vòng 3 chủ trip bổ sung khoản tại chỗ (FR-F05-24c, 24g); người nhận phủ nhận hoặc im lặng (FR-F05-22f, 22g). Còn mở: mở lại trip sau khi đã khoá; tranh chấp về khoản đã ghi; thành viên rời trip |
| OI-15 | F05, chung | **Đã chốt 2026-11-14:** gộp phần lẻ, làm tròn một lần khi kết toán, chủ trip chịu phần dư (FR-F05-25, BR-15). Còn mở: đa tiền tệ, tỷ giá, khoản hoàn/thu nhập/số âm; làm tròn khi quyết toán quỹ (F06) |
| OI-16 | F05 | **Đã chốt 2026-11-14:** hai bước, người trả báo rồi người nhận xác nhận (FR-F05-22). Còn mở: đối chiếu trạng thái ticket lẻ với kết toán event để không ghi trùng |
| OI-17 | F06 | Quyết toán khi quỹ thiếu |
| OI-18 | F06 | Thành viên chưa góp khi đóng quỹ; thay thủ quỹ; xác nhận hoàn tiền; đổi tỷ lệ góp |
| OI-19 | F06 | Tránh tính trùng khi quỹ liên kết với trip |
| OI-20 | F07 | Lời mời ví chung hết hạn; đổi quyền khi offline |
| OI-21 | F07 | Xoá đối đầu với sửa; quy tắc xác định "sửa sau" giữa thiết bị; khôi phục lịch sử |
| OI-22 | F07 | Quyền xuất dữ liệu của thành viên và người chỉ xem |
| OI-23 | F08 | Loại trừ khoản định kỳ khỏi ngân sách; ngân sách tổng và danh mục chồng lấp; làm tròn dự báo; nhắc lại mốc 100% hoặc sau khi sửa hạn mức |
| OI-24 | F08, chung | **Đã chốt 2026-11-14:** chi tiêu cá nhân từ trip là phần chia; ví chung mặc định không tính vào thống kê cá nhân (mục 2.10, phần C). Phần của quỹ chuyển sang OI-19 |
| OI-25 | F08 | Quyền riêng tư và khả năng truy cập của link ảnh sticker trong file xuất |
| OI-26 | Pro | Điều kiện dùng thử; mua lỗi/đang chờ; khôi phục sai tài khoản; hành vi khi Pro hết hạn với nhóm, ngân sách, giao diện vượt giới hạn; gói năm có tự dừng khi mua trọn đời không |
| OI-27 | Riêng tư | **Đã chốt 2026-11-14:** dữ liệu cá nhân ở máy và iCloud; dữ liệu nhóm ở máy chủ Dán; "không rời máy" đổi thành "không gửi cho AI" (mục 2.10, phần B). Còn mở: che ảnh ngân hàng trong ảnh chuyển khoản (thuộc F02 bản sau) |
| OI-28 | NFR | **Đã điền 2026-11-14 cho bản đầu:** NFR-PERF-01 tới 04, NFR-AVAIL-01, NFR-REL-03, NFR-ENV-01; chờ kỹ thuật xác nhận. Còn mở: hiệu năng AI và các flow bản sau |
| OI-29 | Điều hướng | Màn **Tôi** và **Chuyến đi** cấp cao nhất; màn mục tiêu tiết kiệm |
| OI-30 | Thông báo | Giờ yên lặng, chống trùng, hành vi khi tắt, đối tượng nhận trong nhóm |
| OI-31 | Phạm vi giao | **Đã chốt 2026-11-14:** chia nợ trước (F02 tối thiểu rồi F05); xem mục 2.8 |
| OI-32 | Thuật ngữ | `plan.md` gọi người được chia là "Payee". Đề xuất dùng "người tham gia" cho người có phần chia và "người nhận" cho người nhận tiền trả |
| OI-33 | Thống kê | Màu của ngày chi cao nhất: chú thích ghi "đỏ", mockup dùng cột tối |
| OI-34 | Pro | Hành vi khi người dùng Free tạo trip hoặc quỹ thứ 2: mockup giới hạn 1 mỗi loại nhưng không có điểm mở nâng cấp |
| OI-35 | Pro | Gói trọn đời kèm AI không giới hạn: có đặt trần sử dụng hợp lý không; có giữ quảng cáo có thưởng không |
| OI-36 | F06, dữ liệu | Quỹ có cho thành viên chỉ tên không; nếu có, ai gửi bằng chứng góp thay họ |
| OI-37 | Riêng tư | Xoá dữ liệu, xoá tài khoản, thời hạn lưu giữ, dữ liệu nhóm của thành viên đã rời |
| OI-38 | Phạm vi | Xác nhận non-goal: thu nhập, hoàn tiền, khoản âm, số dư ví, mục tiêu tiết kiệm, chuyển tiền giữa ví |
| OI-39 | Kinh doanh | **Đã điền 2026-11-14:** mục tiêu khởi điểm ở mục 1.6, chưa có dữ liệu nền. Còn mở: xem lại sau 4 tuần có dữ liệu thật |
| OI-40 | Pháp lý | Rà soát pháp lý: quy định bảo vệ dữ liệu cá nhân của Việt Nam (Nghị định 13/2023/NĐ-CP và văn bản thay thế hoặc bổ sung đang hiệu lực), điều khoản App Store, cách diễn đạt lời hứa riêng tư |
| OI-41 | Phạm vi | **Đã duyệt 2026-11-14** cho bản đầu (mục 2.8). Còn mở: MoSCoW cho các bản sau |
| OI-42 | Chung | Danh mục đầy đủ trạng thái rỗng, trạng thái lỗi và nội dung từng thông báo |
| OI-43 | F05 | **Đã chốt 2026-11-14:** người tạo khoản và chủ trip sửa hoặc xoá được khi trip đang mở; gộp theo trường, máy chủ xác định thứ tự (FR-F05-32) |
| OI-44 | F05 | **Đã chốt 2026-11-14 (PM):** mã mời 6 ký tự nhập tay (FR-F05-33) |
| OI-45 | Pháp lý | Giữ tên hiển thị của người đã xoá tài khoản trong trip của người khác (PV-06); nơi đặt máy chủ lưu dữ liệu người dùng Việt Nam |
| OI-46 | Riêng tư | Phạm vi số liệu sử dụng và báo cáo lỗi (PV-09); có cần xin đồng ý và có công tắc tắt không |

### 4.1 Phân loại vấn đề mở

Mức ưu tiên và vai trò quyết đã được PO duyệt ngày 2026-11-14. Hạn chốt chưa
có; PO gán khi lập kế hoạch.

| Mức | Vấn đề | Chặn | Vai trò quyết |
|---|---|---|---|
| Đã chốt | OI-31 | — | PO |
| Đã chốt | OI-15 | Phần còn mở (đa tiền tệ, làm tròn ở quỹ) ở mức P1 | PO + Kỹ thuật |
| Đã chốt | OI-01 | Cần kỹ thuật xác nhận tính khả thi | PO + Kỹ thuật |
| Đã chốt | OI-27 | Câu chữ công bố còn chờ OI-40 | PO + Kỹ thuật + Pháp lý |
| Đã chốt | OI-16 | Phần còn mở (ghi trùng ticket/event) ở mức P1 | PO |
| Đã chốt | OI-24 | Phần của quỹ chuyển sang OI-19 | PO |
| **P0** | OI-17 | Quyết toán F06 khi quỹ thiếu | PO |
| Đã chốt | OI-14 | Phần còn mở (mở lại trip đã khoá, tranh chấp, rời trip) ở mức P1 | PO |
| **P0** | OI-05 | Phần còn mở: lỗi và hết lượt AI ở F02, F08 (bản sau). Không còn chặn bản đầu | PO + Thiết kế |
| P1 | OI-02 | Đổi máy không mất dữ liệu | PO + Kỹ thuật |
| P1 | OI-18, OI-19, OI-36 | Đóng quỹ, quỹ liên kết trip, thành viên quỹ | PO |
| P1 | OI-20, OI-21 | Đồng bộ và xung đột ví chung | Kỹ thuật + Thiết kế |
| P1 | OI-23 | Cảnh báo và phạm vi ngân sách | PO |
| P1 | OI-12, OI-13 | Recap: nội dung, điều kiện, gói | PO + Thiết kế |
| P1 | OI-26, OI-34, OI-35 | Quyền lợi gói, hạ gói, chi phí AI | PO |
| P1 | OI-37, OI-40 | Xoá dữ liệu, tuân thủ | PO + Pháp lý |
| Đã chốt | OI-39, OI-41 | Chỉ số cần xem lại khi có dữ liệu; MoSCoW bản sau còn mở | PO |
| P1 | OI-38 | Non-goal | PO |
| Đã chốt | OI-43 | — | PO |
| Đã chốt | OI-44 | — | PM |
| **P0** | OI-45 | Xoá tài khoản và nơi lưu dữ liệu ở bản đầu | Pháp lý |
| P1 | OI-46 | Đo chỉ số ở mục 1.6 | PO + Pháp lý |
| P1 | OI-04, OI-06, OI-08, OI-11 | Nhánh lỗi và ngoại lệ của F01–F03 | Thiết kế |
| P1 | OI-28 | Xác nhận NFR bản đầu; NFR bản sau | Kỹ thuật |
| P2 | OI-03, OI-07, OI-09, OI-10 | Nhánh phụ F01–F03 | Thiết kế |
| P2 | OI-22, OI-25 | Xuất dữ liệu | PO |
| P2 | OI-29, OI-30, OI-42 | Màn cấp cao, thông báo, trạng thái rỗng/lỗi | Thiết kế |
| P2 | OI-32, OI-33 | Thuật ngữ, màu biểu đồ | PO + Thiết kế |

### 4.2 Đề xuất đã được PO duyệt

PO duyệt toàn bộ danh sách dưới đây ngày 2026-11-14. Các mục này giờ là yêu cầu
đã cam kết; nhãn **[Đề xuất]** đã được gỡ khỏi chúng. Danh sách giữ lại để biết
yêu cầu nào không có trong mockup.

| Yêu cầu | Nội dung |
|---|---|
| FR-F01-13 | Từ chối quyền thì giữ đường nhập chữ, không chặn vào Sổ |
| FR-F02-23 | Câu mơ hồ: hiện ý định đã hiểu, yêu cầu hành động lưu rõ ràng |
| FR-F05-22d | Người nhận xác nhận thẳng, không cần người trả báo trước |
| FR-F05-24c | Có báo thiếu thì trip về **Đang mở**; chủ trip gửi kiểm tra lại với 24 giờ mới |
| FR-F05-25b | Làm tròn xuống tới đồng, một lần, trên tổng phần chia của từng thành viên |
| FR-F05-25e | Phần chia ở từng khoản hiển thị làm tròn kèm ghi chú |
| FR-F05-25f | Chia lẻ không tạo trip: người trả chịu phần dư |
| NFR-A11Y-01 – 06 | Sáu yêu cầu tiếp cận |
| Mục 3.1.1 | Thang chữ hệ thống, lưới 4/8 điểm, chữ số tabular |
| Mục 1.6 | Bộ chỉ số |
| Mục 2.8 | Ranh giới "F02 tối thiểu" và MoSCoW của bản đầu |
| Mục 4.1 | Mức ưu tiên và vai trò quyết của vấn đề mở |

FR-F04-06 đã chuyển từ đề xuất sang bắt buộc ở bản 0.2.

**Thêm ở bản 0.4, do người soạn đề ra theo uỷ quyền của PO, cần PO đọc lại:**
mục 2.10 (ID-01 tới ID-07, PV-01 tới PV-08, AT-01 tới AT-08), FR-F05-26 tới 29,
điều hướng của bản đầu ở mục 2.8, và các con số ở mục 1.6. Riêng hai con số
"30 ngày" (FR-F05-27e) và "Sign in with Apple" (ID-02) là lựa chọn của người
soạn, không có trong nguồn.

**Thêm ở bản 0.5, cùng nguồn uỷ quyền:** FR-F05-24e tới 24g, 28a (sửa), 28f,
30, 31; NFR-PERF-01 tới 04, NFR-AVAIL-01, NFR-REL-03, NFR-ENV-01. Các con số
"3 vòng kiểm tra", "iOS 17" và mọi ngưỡng hiệu năng là lựa chọn của người soạn.

FR-F05-32 (ai được sửa khoản trip, OI-43) được PO duyệt ngày 2026-11-14.

**Đề xuất ở bản 0.6, PM duyệt ngày 2026-11-14 (PM-03):** các con số "30 ngày xoá khỏi bản sao lưu" (PV-05), "50 thành viên và
2.000 khoản" (NFR-PERF-06), "mất tối đa 1 giờ, khôi phục trong 4 giờ"
(NFR-REL-05), "200 KB" (NFR-PERF-04).

---

## 5. Phụ lục

### 5.1 Truy vết flow → use case → yêu cầu

| Flow | Use case | Yêu cầu | Tiêu chí chấp nhận | Trang PDF |
|---|---|---|---|---|
| F01 | UC-01 – UC-03 | FR-F01-01 – 14 | AC-F01-01 – 05 | 7–13 |
| F02 | UC-04 – UC-11 | FR-F02-01 – 24 | AC-F02-01 – 09 | 2, 14–21, 58, 72–77 |
| F03 | UC-12 – UC-16 | FR-F03-01 – 15 | AC-F03-01 – 06 | 1, 3, 13, 22–26 |
| F04 | UC-17 – UC-19 | FR-F04-01 – 11 | AC-F04-01 – 05 | 27–29, 37, 46 |
| F05 | UC-20 – UC-28, UC-53 – UC-56 | FR-F05-01 – 33 | AC-F05-01 – 34 | 5, 30–38 |
| Riêng tư | — | NFR-PRI-01 – 16; PV-01 – 08 | AC-PRI-01 – 04 | 7, 9, 16, 62, 66 |
| F06 | UC-29 – UC-35 | FR-F06-01 – 19 | AC-F06-01 – 07 | 4, 39–46 |
| F07 | UC-36 – UC-42 | FR-F07-01 – 17 | AC-F07-01 – 08 | 63–71 |
| F08 | UC-43 – UC-51 | FR-F08-01 – 25 | AC-F08-01 – 09 | 6, 47–62 |
| Pro | UC-52 | FR-PRO-01 – 14 | AC-PRO-01 – 05 | 19, 63, 72–79 |

Tiêu chí chấp nhận phủ luồng chính và các quy tắc tiền của từng flow, chưa phủ
từng FR một. FR có nhãn TBD chưa có tiêu chí vì hành vi chưa được quyết.

### 5.2 Kịch bản chấp nhận

Lấy từ mục 15 của `DESIGN.md`, gắn với yêu cầu tương ứng.

| # | Kịch bản | Yêu cầu |
|---|---|---|
| 1 | Người mới ghi một khoản mà không đăng ký, không cấp quyền camera | FR-F01-12, NFR-USE-01 |
| 2 | `trà sữa 35k hôm qua` xem trước đúng tên, tiền, danh mục, ngày; không tốn lượt AI | FR-F02-02, FR-F02-03 |
| 3 | Câu hai khoản tạo các thẻ riêng sửa được, nêu chỗ chưa chắc, chỉ lưu thẻ đã chọn | FR-F02-10, FR-F02-06 |
| 4 | Câu hỏi trong composer trả lời và không tạo khoản chi | FR-F02-20 |
| 5 | Lưu cập nhật sổ một lần; hoàn tác đảo lại khoản và tổng | FR-F02-08, NFR-REL-01 |
| 6 | Chụp ảnh món không tải ảnh gốc lên; thiếu giá thì không lưu được | FR-F02-12, FR-F02-13, NFR-PRI-03 |
| 7 | Người dùng Free lưu được tổng hoá đơn khi tách món bị khoá | FR-F02-15 |
| 8 | Mua Pro thành công thì tiếp tục tách món, không mất bản quét; tổng theo danh mục khớp hoá đơn | FR-F02-16, FR-PRO-06, BR-03 |
| 9 | Phần chia của trip khớp tổng chi; kết toán giữ đúng số dư ròng từng người | FR-F05-08, FR-F05-13, BR-02, BR-04 |
| 10 | Người chỉ tên có phần chia và xem được kết toán mà không cài app | FR-F05-04 |
| 11 | Khoản ứng trước ghi nghĩa vụ quỹ riêng với chi từ quỹ; quyết toán hoàn ứng trước khi chia dư | FR-F06-09, FR-F06-12, BR-08, BR-12 |
| 12 | Thành viên ví chung không thấy ví cá nhân, không sửa khoản người khác; chủ ví sửa được mọi khoản | FR-F07-09, FR-F07-15, NFR-PRI-06 |
| 13 | Sửa đồng thời gộp theo trường, giữ thay đổi độc lập, lịch sử hiện giá trị bị thay | FR-F07-10, FR-F07-11 |
| 14 | Khoản định kỳ đến hạn chưa xác nhận thì không tính vào chi đã xác nhận | FR-F08-17, BR-09 |
| 15 | Cảnh báo 80% của một danh mục không gửi lặp trong cùng chu kỳ | FR-F08-04 |
| 16 | Ẩn số tiền thì ảnh recap xuất ra không có số tiền | FR-F04-06 |
| 17 | Huỷ nâng cấp vẫn giữ bản nháp và đường lưu miễn phí | FR-F02-17, FR-PRO-07 |

### 5.3 Trạng thái chính

```mermaid
stateDiagram-v2
  state "Trip" as TRIP {
    [*] --> DangMo
    DangMo --> DangKiemTra : Kết thúc trip, gửi kiểm tra
    DangKiemTra --> DaKhoa : Hết 24 giờ, không ai báo thiếu
    DangKiemTra --> DangMo : Hết 24 giờ có báo thiếu, vòng 1 hoặc 2
    DangKiemTra --> DaKhoa : Vòng 3, chủ trip xử lý báo thiếu rồi khoá
    DaKhoa --> DaQuyetToan : Mọi khoản nợ đã trả
    DaQuyetToan --> [*]
  }
  state "Khoản nợ" as DEBT {
    [*] --> ChoTra
    ChoTra --> DaBaoTra : Người trả báo đã chuyển
    DaBaoTra --> DaTra : Người nhận xác nhận
    DaBaoTra --> ChoTra : Người nhận báo chưa nhận được
    ChoTra --> DaTra : Người nhận xác nhận thẳng
    DaTra --> [*]
  }
  state "Khoản góp quỹ" as CONTRIB {
    [*] --> ChuaGop
    ChuaGop --> ChoXacNhan : Thành viên gửi bằng chứng
    ChoXacNhan --> DaGop : Thủ quỹ xác nhận
    DaGop --> [*]
  }
  state "Kỳ khoản định kỳ" as RECUR {
    [*] --> ChoXacNhanKy
    ChoXacNhanKy --> DaXacNhan : Xác nhận đã trừ
    ChoXacNhanKy --> BoQua : Bỏ qua kỳ này
    DaXacNhan --> [*]
    BoQua --> [*]
  }
```

Trip ở **Đang kiểm tra** và **Đã khoá** là chỉ xem (FR-F05-23). Báo thiếu khoản
chặn việc khoá trip trong hai vòng đầu (FR-F05-24). Mở lại trip sau khi **Đã
khoá** chưa được quyết (OI-14).

### 5.4 Bản đầu — góc nhìn rút gọn

Phụ lục này gom riêng những gì thuộc bản đầu, để đọc mà không cần lọc cả tài
liệu. Nội dung chi tiết vẫn nằm ở các mục được dẫn.

**Mục tiêu:** một nhóm ghi các khoản chi chung của chuyến đi, biết ai nợ ai bao
nhiêu, và theo dõi tới khi trả xong.

| Hạng mục | Nội dung |
|---|---|
| Flow | F05 đầy đủ trừ chia theo món, Live Activity, recap; F02 chỉ phần nhập chữ |
| Tác nhân | Chủ trip, thành viên có app, người chỉ tên |
| Use case | UC-04, UC-11, UC-20 tới UC-28, UC-53 tới UC-56 |
| Điều hướng | **Chuyến đi**, nút **+**, **Tôi** (đăng nhập, tên hiển thị, tài khoản nhận tiền) |
| Định danh | Đăng nhập bằng Sign in with Apple khi tạo hoặc vào trip; người chỉ tên dùng link web cá nhân |
| Dữ liệu | Trip và tài khoản nhận tiền lưu ở máy chủ Dán (mục 2.10, phần B) |
| Thực thể | USER, TRIP, TRIP_MEMBER, INVITATION, EXPENSE, CATEGORY, EXPENSE_ALLOCATION, DEBT, REPAYMENT, PAYOUT_ACCOUNT, MISSING_REPORT, EDIT_HISTORY |
| Quy tắc | BR-01, 02, 04, 05, 06, 11, 13, 14, 15 |
| Chỉ số | Bảng "Chỉ số của bản đầu" ở mục 1.6 |
| NFR | NFR-PRI-13 tới 16, NFR-OFF-03, NFR-PERF-01 tới 04, NFR-AVAIL-01, NFR-REL-01, NFR-REL-03, NFR-ENV-01, NFR-L10N-01 |

**Luồng chính của bản đầu:**

1. Chủ trip đăng nhập, tạo trip, mời bằng link hoặc QR, thêm người chỉ tên.
2. Thành viên ghi khoản bằng chữ, chọn người trả và cách chia; ghi được cả khi mất mạng.
3. Chủ trip gửi kiểm tra. Trip chỉ xem trong 24 giờ.
4. Báo thiếu được gom trong 24 giờ. Hết hạn mà có báo thiếu thì trip mở lại để bổ sung; tối đa 3 vòng, vòng 3 chủ trip bổ sung tại chỗ rồi khoá.
5. Trip khoá. Hệ thống làm tròn một lần, chủ trip chịu phần dư, rồi tính danh sách chuyển khoản.
6. Người nhận nhập tài khoản nhận tiền nếu chưa có. Người trả chuyển khoản ngoài app rồi báo đã chuyển.
7. Người nhận xác nhận, hoặc báo chưa nhận được. Với người chỉ tên, hoặc khi người nhận im lặng quá 7 ngày, một thành viên có app không phải người trả xác nhận thay.
8. Mọi khoản **Đã trả** thì trip **Đã quyết toán**.

**Không thuộc bản đầu:** Sổ, lịch, sticker, giọng nói, ảnh, hoá đơn, AI, recap,
quỹ, ví chung, ngân sách, thống kê, khoản định kỳ, widget, gói Pro.

**Điều kiện trước khi bắt đầu làm:** đội kỹ thuật đo thử các ngưỡng NFR (phụ
lục 5.5); pháp lý rà soát OI-40 và OI-45.

### 5.5 Rà soát kỹ thuật mục 2.10 và NFR bản đầu

**Phạm vi và giới hạn của rà soát này.** Đây là rà soát trên giấy do người soạn
tài liệu thực hiện ngày 2026-11-14: đối chiếu từng yêu cầu với khả năng đã biết
của iOS, iCloud, Sign in with Apple, thông báo đẩy và VietQR. Chưa có prototype,
chưa có phép đo, chưa có đội kỹ thuật nào ký. Kết luận "khả thi" nghĩa là không
thấy rào cản về nguyên tắc; các con số hiệu năng vẫn phải được đo.

Ký hiệu: **Đạt** = làm được như đã viết. **Đạt, đã sửa** = làm được sau khi sửa
câu chữ ở bản 0.6. **Cần quyết** = làm được nhưng thiếu một quyết định.

**A. Định danh**

| Mục | Kết luận | Chi tiết |
|---|---|---|
| ID-01 | Đạt, đã bổ sung | Ghi cục bộ không cần tài khoản là làm được. Đồng bộ iCloud chỉ chạy khi máy đã đăng nhập iCloud; nếu không, dữ liệu chỉ ở trên máy và mất khi mất máy. Thêm ID-08 |
| ID-02 | Đạt, đã bổ sung | Sign in with Apple có sẵn trên mọi máy chạy iOS 17. Máy chủ phải kiểm tra mã định danh do Apple cấp. Apple chỉ trả tên người dùng ở lần cấp quyền đầu tiên và có thể che email; cả hai không ảnh hưởng vì Dán tự hỏi tên hiển thị và không cần email. Ứng dụng có tạo tài khoản thì phải cho xoá tài khoản ngay trong ứng dụng và thu hồi liên kết với Apple: thêm ID-09. Rủi ro khoá vào hệ Apple: thêm ID-10 |
| ID-03 | Đạt | Tên hiển thị không cần duy nhất. Username duy nhất cần máy chủ kiểm tra, để bản sau |
| ID-04 | Đạt, đã bổ sung | Link mang mã bí mật là cách làm chuẩn. Điểm yếu: ai có link thì xem được, và link lọt qua lịch sử trình duyệt, ảnh chụp màn hình, hoặc trình tạo xem trước của ứng dụng nhắn tin (các trình này tự tải trang khi link được dán vào). Thêm FR-F05-27g, 27h, 27i |
| ID-05 | Đạt | Gắn thành viên chỉ tên vào tài khoản là một lần cập nhật ở máy chủ; phải làm trọn vẹn hoặc không làm gì, và link mời riêng chỉ dùng được một lần |
| ID-06 | Đạt | Dữ liệu cá nhân về qua iCloud, dữ liệu nhóm về sau khi đăng nhập. Phụ thuộc ID-08 |
| ID-07 | Đạt | Không có rào cản |

**B. Nơi lưu dữ liệu và riêng tư**

| Mục | Kết luận | Chi tiết |
|---|---|---|
| PV-01 | Đạt, đã sửa | Tách dữ liệu cá nhân (máy và iCloud) với dữ liệu nhóm (máy chủ) là làm được. Nhưng AC-PRI-04 bản cũ nói "không dữ liệu nào trên máy chủ", mâu thuẫn với việc đo chỉ số ở mục 1.6 và tỷ lệ treo ứng dụng ở NFR-REL-03: cả hai đều cần gửi số liệu về máy chủ. Đã sửa AC-PRI-04 thành "không nội dung chi tiêu nào", thêm PV-09 và OI-46 |
| PV-02 | Đạt | Chỉ là câu chữ; bản đầu không gửi gì cho AI |
| PV-03 | Đạt | Một màn hình trước lần đầu vào nhóm |
| PV-04 | Đạt, đã sửa | Mã hoá khi truyền và khi lưu là chuẩn thông thường. Nó không ngăn bên vận hành đọc dữ liệu. Mã hoá đầu cuối không hợp với link web cho người không có tài khoản và với việc máy chủ tính kết toán, nên không đề xuất. Đã sửa PV-04 để câu chữ công bố không hứa quá |
| PV-05 | Đạt, đã sửa | Xoá khỏi hệ thống đang chạy thì làm ngay được. Bản sao lưu không xoá từng bản ghi ngay được; nó hết hạn theo chu kỳ. Mã VietQR đã gửi đi hoặc đã chụp lại thì không thu hồi được. Đã sửa PV-05 |
| PV-06 | Cần quyết (pháp lý) | Về kỹ thuật, đổi thành viên thành người chỉ tên là đơn giản và giữ đúng số dư. Việc giữ tên hiển thị của người đã yêu cầu xoá tài khoản là câu hỏi pháp lý, không phải kỹ thuật: OI-45. Phương án dự phòng nếu không được giữ tên: thay bằng "Thành viên đã rời" |
| PV-07 | Đạt | Không có rào cản |
| PV-10 | Đạt | Thông báo nhóm cần mã thiết bị ở máy chủ; nhắc nhở cá nhân chạy cục bộ trên máy |

**C. Quy chi**

| Mục | Kết luận | Chi tiết |
|---|---|---|
| AT-01, AT-02 | Đạt | Phần chia và khoản phải thu đều suy ra từ dữ liệu trip |
| AT-03 | Đạt, có lưu ý | Khi có Sổ, máy phải ghép dữ liệu cá nhân (trên máy) với phần chia (từ máy chủ). Cần bản lưu tạm phần chia trên máy để Sổ đọc được khi mất mạng |
| AT-04 | Đạt | Một bút toán chênh lệch vào ngày trip khoá |
| AT-05 | Đạt, có lưu ý | Chuyển khoản từ kho cá nhân sang máy chủ không thể là một thao tác trọn vẹn duy nhất. Phải tạo ở máy chủ trước, có xác nhận rồi mới gỡ ở máy, để mất mạng giữa chừng không làm mất hoặc nhân đôi khoản. Ảnh của khoản không theo sang trip (PV-02). Thuộc bản sau |
| AT-06 | Đạt | Bộ lọc theo ví |
| FR-F05-25 | Đạt, có lưu ý | Muốn gộp phần lẻ thì không lưu phần chia đã làm tròn. Nên lưu quy tắc chia (ai, tỷ lệ nào) và tính bằng số nguyên lúc kết toán. Cách chia "theo số tiền" vốn đã là số nguyên |
| FR-F05-13 | Đạt, đã sửa | Tìm số khoản chuyển ít nhất tuyệt đối là bài toán khó khi nhóm lớn. Cách ghép người nợ nhiều nhất với người được nhận nhiều nhất cho không quá n − 1 khoản chuyển và đủ tốt cho nhóm đi chơi. Đã sửa câu chữ để không hứa "ít nhất" |

**D. Các yêu cầu bản đầu khác có điểm kỹ thuật đáng nêu**

| Yêu cầu | Kết luận | Chi tiết |
|---|---|---|
| FR-F05-26 (VietQR) | Đạt, đã bổ sung | Mã VietQR tạo được ngay trên máy từ mã ngân hàng, số tài khoản, số tiền và nội dung; không cần dịch vụ bên ngoài. Cần danh sách mã ngân hàng cập nhật được: FR-F05-26f. Dán không tra được tên chủ tài khoản nếu không có đối tác ngân hàng, nên nhập sai số thì tiền đi sai nơi: FR-F05-26e |
| FR-F05-26d | Đạt, đã sửa | Phải chặn ở máy chủ. Trước khi trip khoá chưa có khoản nợ nào, nên chưa ai thấy tài khoản của ai |
| FR-F05-12, 17, 27e | Đạt, đã bổ sung | Mốc 24 giờ, nhắc 3 ngày, hạn link cần tác vụ hẹn giờ ở máy chủ, không dựa vào máy người dùng: NFR-REL-04 |
| FR-F05-17 | Đạt, có lưu ý | Nhắc tự động đi qua thông báo đẩy. Người dùng từ chối quyền thông báo thì không nhận được; cần hiện nhắc trong ứng dụng làm phương án thay |
| FR-F05-02 (link mời) | Đã quyết: mã mời nhập tay (FR-F05-33) | Người đã cài app mở link thì vào thẳng trip. Người chưa cài thì được đưa tới App Store; sau khi cài, ứng dụng không tự biết link ban đầu, họ phải mở lại link. Ảnh hưởng trực tiếp tới chỉ số "link mời dẫn tới tham gia ≥ 30%": OI-44 |
| FR-F05-30 (mất mạng) | Đạt, đã bổ sung | Làm được nếu mỗi khoản mang mã do máy tạo: NFR-REL-06 |
| Sửa khoản trip | Đã quyết | Tài liệu nguồn không nói ai sửa được khoản trip và xử lý ra sao khi hai người sửa cùng lúc. PO đã duyệt FR-F05-32 ngày 2026-11-14 (OI-43) |
| Chia sẻ qua Zalo | Đạt | Dùng bảng chia sẻ của iOS; không cần tích hợp riêng với Zalo |

**E. NFR bản đầu**

| NFR | Kết luận | Chi tiết |
|---|---|---|
| NFR-PERF-01 (300 ms) | Đạt, cần đo | Phân tích câu theo luật trên máy thường chỉ mất vài mili giây; ngưỡng rộng rãi |
| NFR-PERF-02 (1 giây) | Đạt, cần đo | Cần bản lưu tạm trên máy. Lần mở đầu tiên sau khi cài không thuộc ngưỡng này |
| NFR-PERF-03 (5 giây) | Đạt, đã sửa | Chỉ cam kết được khi ứng dụng ở máy nhận đang mở. iOS không bảo đảm thời điểm giao thông báo đẩy và giới hạn việc đánh thức ứng dụng ở nền. Đã thu hẹp điều kiện |
| NFR-PERF-04 (2 giây) | Đạt, đã sửa | Trang chỉ có chữ và một mã QR. Đã thêm trần 200 KB và làm rõ là đo nội dung chính |
| NFR-PERF-06 | Mới | Ngưỡng hiệu năng vô nghĩa nếu không có giới hạn kích thước trip và đời máy đo |
| NFR-AVAIL-01 (99,5%) | Đạt | Cho phép ngừng khoảng 3,6 giờ mỗi tháng. Mức này vừa phải, nhưng cần giám sát và người trực. Thêm cách đo: NFR-AVAIL-02 |
| NFR-REL-03 (99,5% phiên) | Đạt, có lưu ý | Mức thông thường của ứng dụng di động. Muốn đo phải gửi báo cáo lỗi về máy chủ, tức phụ thuộc PV-09 và phải khai trong nhãn riêng tư trên App Store |
| NFR-ENV-01 (iOS 17) | Đạt | Mọi tính năng bản đầu đều có từ trước iOS 17. Chưa có số liệu về tỷ lệ máy của người dùng mục tiêu chạy iOS 17 trở lên; cần kiểm tra trước khi chốt |
| NFR-PRI-13 tới 16 | Đạt | Xem phần B |
| NFR-REL-05 | Mới | Bản cũ không có yêu cầu sao lưu cho dữ liệu trip, dù đó là sổ tiền. Con số là đề xuất |

**Tổng kết**

- Không có mục nào ở 2.10 hay NFR bản đầu bị kết luận là không làm được.
- 6 chỗ đã sửa câu chữ vì bản cũ hứa điều không bảo đảm được: PV-04, PV-05, AC-PRI-04, NFR-PERF-03, NFR-PERF-04, FR-F05-13.
- OI-43 (sửa khoản trip) đã được PO chốt. OI-44 (người chưa cài app mở link mời) đã được PM chốt. Còn 1 chỗ cần quyết: OI-45 (giữ tên sau khi xoá tài khoản, nơi đặt máy chủ), thuộc pháp lý.
- Việc còn lại cho đội kỹ thuật thật: dựng thử đồng bộ trip và link web, rồi đo NFR-PERF-01 tới 04 trên máy cũ nhất chạy iOS 17.
