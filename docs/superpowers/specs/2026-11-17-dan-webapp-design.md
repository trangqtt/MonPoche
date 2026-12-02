# Dán — web app bản đầu, dựng bằng đội agent (bản thiết kế)

> Cập nhật 2026-12-02: Yêu cầu mới chọn ứng dụng mobile React Native với Expo,
> backend NestJS và Bun workspaces (`frontend/`, `backend/`). Các lựa chọn
> web/Vite, Fastify và pnpm dưới đây là lịch sử; không áp dụng cho khung mã mới.
> Phạm vi sản phẩm vẫn theo SRS. Xem README ở gốc để chạy khung mã hiện tại.

| Mục | Giá trị |
|---|---|
| Ngày | 2026-11-17 |
| Trạng thái | Người yêu cầu ra lệnh thực thi ngày 2026-11-17; coi là đã duyệt |
| Tài liệu gốc | `docs/SRS.md` 0.8, `docs/SAD.md` 0.2 |
| Phạm vi | Bản đầu của SRS: F02 tối thiểu và F05, client là web app chạy trên máy này |

Tài liệu này không lặp lại SRS và SAD. Nó ghi những gì **khác** hoặc **thêm** so
với hai tài liệu đó khi client đầu tiên là web app, và cách đội agent làm việc.
Chỗ nào không nhắc tới thì SRS và SAD có hiệu lực nguyên văn. Mã `FR-`, `AC-`,
`BR-`, `NFR-`, `PV-`, `ID-` là của SRS; `AD-`, `D-OI-` là của SAD.

Quy ước: **[Đã chốt]** là điều người yêu cầu đã chọn trong buổi trao đổi ngày
2026-11-17. **[Đề xuất]** là lựa chọn của người soạn, người yêu cầu chưa bác
nhưng cũng chưa xem xét kỹ; đọc lại khi duyệt.

---

## 1. Ý định

**[Đã chốt]** Làm web app trước, thay cho app iPhone, làm client đầu tiên của
bản đầu. Web app chạy trên máy này, đăng nhập giả bằng cách chọn tên. Việc được
làm bởi một đội agent, mỗi agent một vai, theo từng bước.

Người yêu cầu chưa nói lý do chọn web trước. **Cách hiểu của người soạn:** máy
này không có Xcode nên không dựng và chạy được app SwiftUI; web app cho phép đi
hết luồng chia nợ trên một máy chủ và cơ sở dữ liệu thật, kiểm các tiêu chí chấp
nhận của SRS, rồi app iPhone sau này dùng lại nguyên API đó. Nếu lý do thật khác
đi thì mục 3 và mục 4 cần xem lại.

## 2. Mục tiêu, ngoài mục tiêu, điều phải tránh

### 2.1 Mục tiêu

1. Một người ngồi trước máy này đi được trọn luồng chính của bản đầu (SRS phụ
   lục 5.4, tám bước) bằng nhiều tab trình duyệt, mỗi tab đóng vai một thành viên.
2. Máy chủ và API theo đúng SAD mục 3 tới 9, để client iOS sau này dùng lại mà
   không phải đổi API.
3. Mỗi tiêu chí chấp nhận thuộc phạm vi (mục 2.4) có ít nhất một kiểm thử tự
   động chạy qua, và có bảng đối chiếu AC → kiểm thử.
4. Việc được chia thành các lát chức năng; xong mỗi lát thì có thứ chạy được
   và xem được.

### 2.2 Ngoài mục tiêu

- App iPhone, SwiftUI, SQLite trên máy, widget, Live Activity.
- Sign in with Apple thật, thông báo đẩy APNs, đưa lên mạng, tên miền, hosting.
- Kho khoá (KMS), sao lưu và khôi phục (NFR-REL-05), mức sẵn sàng 99,5%
  (NFR-AVAIL-01, 02), chạy hai bản dịch vụ, mã hoá ổ đĩa và TLS trên máy này.
- Đo NFR-PERF-01, 02 trên máy iPhone cũ nhất (cổng 1 của SRS). Web app chỉ cho
  số đo tham khảo trên trình duyệt.
- Cổng pháp lý (OI-40, OI-45, OI-46). Câu chữ riêng tư trong web app là bản nháp.
- Mọi thứ SRS xếp Could hoặc Won't cho bản đầu: ngân sách trip, USD/THB, chia
  theo món, recap, AI, giọng nói, ảnh, hoá đơn, gói Pro.
- F01, F03, F04, F06, F07, F08.
- Mở app khi máy đã mất mạng từ trước (cần service worker). Xem mục 4.6.

### 2.3 Điều phải tránh

Web app sẽ là thất bại, dù chạy được, nếu:

- Sai một đồng ở phần chia, số dư ròng hay danh sách chuyển; hoặc có số thực dấu
  phẩy động trên đường tính tiền (BR-01, AD-06).
- Trình duyệt tự tính ra số dư hay trạng thái mà máy chủ không xác nhận, rồi
  hiện như số chính thức (AD-02). Số tạm phải mang nhãn chưa đồng bộ.
- API có lối tắt chỉ web dùng được, khiến client iOS phải có API khác.
- Đăng nhập giả lọt ra ngoài chế độ thử: nó phải tắt mặc định và máy chủ thử chỉ
  nghe trên `127.0.0.1`.
- Dùng cụm "không rời máy" cho dữ liệu nhóm (PV-02), hoặc hiện tài khoản nhận
  tiền cho người không nợ chủ tài khoản (FR-F05-26d).
- Dựng sẵn thứ thuộc flow khác "cho tiện sau này".

### 2.4 Tiêu chí chấp nhận thuộc phạm vi

| Nhóm | Thuộc phạm vi | Không thuộc phạm vi, lý do |
|---|---|---|
| AC-F02 | 01 (bỏ vế lượt AI), 07 (bỏ vế ngân sách) | 02, 03, 06: cần AI hoặc Sổ. 04, 05: ảnh, hoá đơn. 08: FR-F02-07 mức Should, để sau. 09: bản đầu chưa có ví |
| AC-F05 | 01 tới 06, 08 tới 34 | 07: chia theo món, Won't |
| AC-PRI | 01, 02, 03 | 04: bản đầu chưa có khoản cá nhân |

Vế "không khoản chi mới nào xuất hiện trong Sổ" của AC-F05-04 được kiểm bằng:
số dòng `expenses` của trip không đổi sau khi trả nợ.

Yêu cầu mức Should của bản đầu: làm FR-F05-17, 31, 33 vì chúng có AC ở trên.
"Qua Zalo" (FR-F05-02, 14) trên web là nút sao chép link và bảng chia sẻ của
trình duyệt nếu có. FR-F02-06, 07 (ghi nhớ danh mục) không làm ở vòng này.

## 3. Ràng buộc

- Máy này: macOS, không có Xcode. Docker 29.4 có sẵn. Node dùng bản 22 qua nvm
  (ghi vào `.nvmrc`); Node mặc định của máy là 12, không dùng được.
- Cổng `5432` và `5173` đang do dự án khác dùng. Dùng: PostgreSQL `5434`, API
  `8787`, web `5180`. Mọi cổng chỉ nghe trên `127.0.0.1`.
- Thư mục chưa là kho git. Bước đầu của kế hoạch là `git init` và commit hiện
  trạng. **[Đề xuất]** Đội commit sau mỗi nhiệm vụ đã qua kiểm; không đẩy đi đâu.
- Prototype hiện có (`index.html`, `app.js`, `styles.css`, `tests/`) giữ nguyên,
  không sửa, không xoá. Web app mới nằm ở thư mục riêng.
- Phạm vi bản đầu đã đóng băng (PM-05 của SRS).

## 4. Thiết kế

### 4.1 Hình dạng

```text
 Trình duyệt (tab A, B, C…)              Trình duyệt của người chỉ tên
 ┌─────────────────────────┐             ┌──────────────────────┐
 │ Web app (React)         │             │ Trang nghĩa vụ       │
 │  - bộ phân tích câu     │             │ HTML tĩnh, không JS  │
 │  - IndexedDB: bản lưu   │             └──────────┬───────────┘
 │    tạm, outbox, nháp    │                        │ GET /s/{token}
 └───────────┬─────────────┘                        │
   REST /v1  │  luồng sự kiện                       │
 ┌───────────▼────────────────────────────────────▼───────────┐
 │ Dịch vụ máy chủ (Node, Fastify)                             │
 │ xác thực · trip · khoản chi · kiểm tra/khoá · kết toán ·    │
 │ trả nợ · thông báo trong app · trang web · tác vụ hẹn giờ   │
 └───────────────────────────┬─────────────────────────────────┘
                             │
                   PostgreSQL (Docker, cổng 5434)
```

Giữ nguyên AD-01, 02, 04 tới 13 của SAD. Thay AD-03 (xem 4.2).

### 4.2 Chỗ khác với SAD

| # | SAD nói | Web app làm | Nguồn |
|---|---|---|---|
| 1 | AD-03: Swift, SwiftUI, SQLite | React + Vite + TypeScript; kho cục bộ là IndexedDB với đúng các bảng ở SAD 4.3 | [Đã chốt] web trước; công nghệ là [Đề xuất] |
| 2 | `POST /auth/apple` | Thêm `POST /v1/auth/dev` nhận một tên, chỉ bật khi `AUTH_MODE=dev`. `/auth/apple` có trong hợp đồng API nhưng trả `501` | [Đã chốt] đăng nhập giả, tách lớp |
| 3 | `users.apple_subject` | Hai cột `auth_provider`, `auth_subject`, duy nhất theo cặp. Bản thử dùng `dev` | [Đề xuất] |
| 4 | Thông báo đẩy qua APNs | Bảng `notifications` và hộp thông báo trong app; luồng sự kiện báo có thông báo mới. Lớp gửi thông báo là một giao diện, bản hiện tại chỉ ghi vào bảng | [Đề xuất] |
| 5 | `PUT /me/devices/{deviceId}` | Có trong hợp đồng, trả `501` | [Đề xuất] |
| 6 | Không có | `GET /v1/notifications`, `POST /v1/notifications/{id}/read` | [Đề xuất] |
| 7 | Không có (FR-F05-26f đòi danh sách ngân hàng cập nhật được) | Bảng `banks` và `GET /v1/banks` | [Đề xuất] |
| 8 | Kho khoá riêng (AD-12) | Số tài khoản vẫn mã hoá mức trường bằng AES-256-GCM; khoá lấy từ biến môi trường qua một giao diện `KeyProvider`. File `.env` không commit, có `.env.example` | [Đề xuất] |
| 9 | Giờ máy chủ thật | Máy chủ đọc giờ qua một lớp đồng hồ. Ở chế độ thử có `POST /v1/dev/clock/advance` và `POST /v1/dev/jobs/run` để tua qua mốc 24 giờ, 3 ngày, 7 ngày | [Đề xuất] |
| 10 | Hai bản dịch vụ | Chạy một bản. Dịch vụ vẫn không giữ trạng thái trong bộ nhớ; luồng sự kiện phát qua `LISTEN/NOTIFY` của PostgreSQL để sau này chạy nhiều bản được | [Đề xuất] |
| 11 | Ảnh bìa trip (FR-F05-01) | Không làm; lược đồ SAD không có cột này | [Đề xuất] |

Các điểm cuối ở dòng 2, 9 không tồn tại khi `AUTH_MODE` khác `dev`: máy chủ
không đăng ký đường dẫn, và có kiểm thử cho việc đó.

Bốn việc PO còn treo ở SAD 12.3 được lấy theo đề xuất của chính SAD **[Đề xuất]**:

- D-OI-03: sửa và xoá khoản cần có mạng.
- D-OI-06: hoàn tác là xoá khoản, cho phép khi trip còn `OPEN`.
- D-OI-08: trip `SINGLE` khoá ngay khi tạo, không qua 24 giờ kiểm tra.
- D-OI-09: bản đầu không có chức năng rời trip. Chỗ này **chặt hơn** đề xuất
  của SAD (SAD chỉ cấm rời khi đã có khoản liên quan): người vào nhầm trip và
  chưa có khoản nào cũng không tự rời được. Lý do: bớt một luồng và một bộ quy
  tắc quyền; chủ trip xoá trip tạo nhầm được.

### 4.2a Chỗ SRS và SAD chưa nói rõ **[Đề xuất]**

Người đọc bản thiết kế trước khi duyệt đã chỉ ra các chỗ dưới đây. Mỗi dòng là
lựa chọn của người soạn.

| Chỗ hở | Lựa chọn | Lý do |
|---|---|---|
| "Chia đều cả trip" có tính người vào trip sau không | Không. Phần chia là danh sách người cụ thể chụp tại lúc lưu khoản, đúng như ví dụ ở SAD 5.3 và thuật toán 6.1. Người vào sau không gánh khoản cũ; người tạo khoản hoặc chủ trip sửa khoản để thêm họ | Số dư không tự đổi khi có người vào; khoản ghi lúc mất mạng với danh sách thành viên cũ vẫn hợp lệ |
| Máy chủ nhận `EQUAL_ALL` mà danh sách phần chia không phủ hết thành viên hiện tại | Nhận, và ghi lại thành `EQUAL_SUBSET`. Máy chủ chỉ đòi mọi người trong danh sách thuộc trip | Hệ quả của dòng trên |
| Chủ trip xoá tài khoản thì trip không còn ai làm chủ (SAD 7.4) | Quyền chủ trip chuyển cho thành viên có app vào trip sớm nhất; người đó được báo. Nếu không còn thành viên có app nào, trip giữ nguyên trạng thái, chỉ còn xem được qua link web đã phát. Trường hợp sau là lỗ hổng của SRS, ghi lại để PO quyết | ID-09 đòi xoá tài khoản làm được ngay; xoá luôn trip thì mất sổ của người khác |
| Chủ trip xoá trip ở trạng thái nào | Mọi trạng thái, đúng câu chữ PV-06. Hộp xác nhận nêu số khoản nợ chưa trả sẽ mất; thành viên có app được báo | Theo SRS |
| Đổi tên trip, ngày; đổi tên hiển thị thành viên (`PATCH`) | Làm ở lát 1. Xoá trip làm ở lát 7 | Có trong SAD 5.2, bản trước của tài liệu này bỏ sót |
| Nội dung chuyển khoản (FR-F05-14) | Chữ không dấu, viết hoa: tên người trả, chữ `TRA`, tên trip; cắt theo giới hạn độ dài của chuẩn VietQR | Người nhận nhìn sao kê nhận ra ai trả cho trip nào |

### 4.3 Công nghệ **[Đề xuất]**

TypeScript cho mọi phần. Một kho mã, ba gói:

| Gói | Nội dung | Ai viết |
|---|---|---|
| `packages/core` | Mã thuần, không phụ thuộc mạng hay DB: kiểu tiền, phân tích và định dạng tiền Việt, bộ phân tích câu, tính phần chia và làm tròn (SAD 6.1), số dư ròng và danh sách chuyển (SAD 6.2), phân loại xác nhận (SAD 6.3), tạo chuỗi VietQR | Backend Dev |
| `apps/server` | Fastify, PostgreSQL, tác vụ hẹn giờ, luồng sự kiện, trang nghĩa vụ | Backend Dev |
| `apps/web` | React + Vite, IndexedDB | Frontend Dev |

- Hợp đồng API là một file OpenAPI duy nhất (`docs/api/openapi.yaml`). Kiểu dữ
  liệu của cả máy chủ và web sinh ra từ file này. Máy chủ kiểm yêu cầu theo nó.
- Tiền trong JSON là số nguyên `amount_minor` như SAD 5.1; máy chủ từ chối số
  không phải số nguyên an toàn. Phép tính phần chia dùng `BigInt` và phân số
  nguyên. Cột `bigint` không bao giờ đi qua kiểu `number` trong phép tính.
- `packages/core` là nơi duy nhất chứa công thức tiền. Máy chủ dùng nó để ra số
  chính thức; web dùng nó cho hai việc và chỉ hai việc: hiện phần chia làm tròn
  của từng khoản kèm ghi chú (FR-F05-25e), và cộng tác động của `outbox` vào số
  dư tạm (FR-F05-30b).
- Kiểm thử: Vitest; fast-check cho kiểm thử theo tính chất; Playwright cho kiểm
  thử đầu cuối với nhiều ngữ cảnh trình duyệt.
- Lược đồ DB là SAD 4.1 cộng các thay đổi ở 4.2, viết thành file migration SQL.

### 4.4 Đăng nhập thử

- Màn đăng nhập: nhập một tên, hoặc chọn một người dùng thử đã có. Không mật khẩu.
- Máy chủ cấp mã phiên ngắn hạn và mã làm mới đúng như SAD 7.1, để phần phiên
  không phải viết lại khi có Sign in with Apple.
- Nhiều tab của cùng một trình duyệt phải đăng nhập được thành nhiều người khác
  nhau cùng lúc. Kho cục bộ (IndexedDB) vì thế phải tách theo người dùng.
- Màn giải thích dữ liệu nhóm (PV-03, AC-PRI-01) vẫn hiện trước lần đầu tạo hoặc
  vào trip, và có dòng ghi rõ câu chữ chưa qua rà soát pháp lý.
- Xoá tài khoản (`DELETE /me`) làm đủ như SAD 7.4; bước thu hồi với Apple là
  thao tác rỗng ở lớp đăng nhập thử.

### 4.5 Bộ phân tích câu

Hàm thuần trong `packages/core`, chạy trên trình duyệt, không gọi mạng. Đầu vào:
câu chữ, danh sách thành viên của trip, ngày hôm nay. Đầu ra: bản xem trước.

- Tiền: `35k` → 35.000; `4tr5` → 4.500.000; `1tr25` → 1.250.000; `600k`;
  `35.000`; `35000`.
- Ngày: `hôm nay`, `hôm qua`, `hôm kia`; không có thì là hôm nay.
- Người trả: `<tên thành viên> trả`. Không có thì mặc định là người đang nhập.
- Cách chia: `chia đều`, `chia N`, `chia <tên>, <tên>`. Không có thì chia đều
  cả trip. `chia N` với N bằng số thành viên là chia đều cả trip; N khác thì là
  "một số người" và bản xem trước chưa lưu được cho tới khi chọn đủ N người.
- Danh mục: đoán theo từ khoá từ một danh sách cố định; không khớp thì là
  "Khác", hiện rõ để đổi.
- Bản xem trước cho sửa tên, tiền, danh mục, ngày, ghi chú, người trả, cách
  chia. Ví, cách thanh toán và tag không có ở bản đầu vì lược đồ SAD không có.

### 4.6 Mất mạng trên web

"Mất mạng" ở vòng này nghĩa là: web app đã mở sẵn, sau đó mạng rớt. Đủ cho
AC-F05-24, 25, 26. Kiểm bằng chế độ offline của Playwright.

- Chỉ lệnh tạo khoản vào `outbox`; gửi lại theo thứ tự với khoảng chờ tăng dần;
  mã khoản do trình duyệt tạo là khoá chống trùng (AD-07).
- Mọi lệnh khác khi mất mạng hiện câu "cần có mạng" và không xếp hàng.
- Máy chủ trả `409 TRIP_NOT_OPEN` thì khoản sang `drafts`; nếu trip đang
  `IN_REVIEW` thì gợi ý báo thiếu, điền sẵn từ bản nháp.
- Trip đã mở trước đó vẫn xem được từ bản lưu tạm khi mất mạng.

### 4.7 Thông báo và nhắc

Không có thông báo đẩy. Mọi chỗ SAD ghi "báo thành viên" trở thành: ghi một dòng
`notifications` cho từng người nhận có app, và phát sự kiện để tab đang mở cập
nhật số đếm ở hộp thông báo. Nhắc nợ (FR-F05-17) tính là một thông báo; giới hạn
3 lần cách nhau 3 ngày giữ nguyên. Nội dung thông báo không chứa số tiền hay tên
người, như SAD mục 8 quy định cho thông báo đẩy, để lớp gửi APNs sau này dùng
lại được dòng dữ liệu đó.

### 4.8 VietQR và danh sách ngân hàng

- Chuỗi VietQR tạo trong `packages/core` theo chuẩn mã QR chuyển khoản NAPAS
  (cấu trúc EMVCo, mã kiểm CRC-16). Máy chủ tạo chuỗi; web app và trang nghĩa vụ
  chỉ vẽ nó thành SVG.
- Bảng `banks` gồm mã ngân hàng, tên, mã BIN. Dữ liệu gốc lấy từ danh sách công
  khai của NAPAS/VietQR và **phải được đối chiếu với nguồn đó**, không ghi theo
  trí nhớ. Agent được tải danh sách công khai này qua mạng một lần rồi commit
  thành file dữ liệu gốc; yêu cầu tải không mang thông tin nào của người dùng
  hay dự án.
- Kiểm thử so chuỗi tạo ra với ít nhất một chuỗi mẫu lấy từ tài liệu chuẩn công
  khai, dùng số tài khoản giả. Nếu không tìm được chuỗi mẫu kiểm chứng được, QA
  ghi rõ "VietQR chưa kiểm với mẫu ngoài" trong báo cáo lát 4 thay vì coi là đạt;
  khi đó người yêu cầu cần quét thử bằng một ứng dụng ngân hàng.
- Trang nghĩa vụ `/s/{token}` theo đúng SAD 7.3: không JavaScript, không tài
  nguyên ngoài, đủ các tiêu đề phản hồi, không quá 200 KB (có kiểm thử đo).

### 4.9 Màn hình

Giao diện tiếng Việt, tiền hiện dạng `35.000đ`. Bố cục ưu tiên bề ngang điện
thoại (390 điểm); trên màn hình rộng là một cột ở giữa. CSS thuần, dùng lại bộ
biến màu của `styles.css` hiện có (`--paper`, `--green`, `--ink`…) và các
component ở SRS 3.1.1. Không dùng thư viện giao diện.

```text
┌──────────────────────────────┐
│ Đà Lạt 3 ngày        ⟳ Chờ 1 │  ← nhãn Chờ đồng bộ
│ Tổng chi  4.800.000đ         │
│ Nam đang ứng nhiều nhất      │
├──────────────────────────────┤
│ Lẩu · An trả        600.000đ │
│ Xăng · Nam trả      400.000đ │
│ …                            │
├──────────────────────────────┤
│ Nam  +1.200.000đ   An +400k  │
│ Linh  −400.000đ  Minh −1,2tr │
│ [ Chốt trip ]                │
├──────────────────────────────┤
│  Chuyến đi      ( + )    Tôi │
└──────────────────────────────┘
```

Danh sách màn theo SAD mục 10, thêm **Đăng nhập thử** và **Hộp thông báo**.
Sáu màn SAD ghi là chưa có trong mockup (Chuyến đi, Tôi, Đang kiểm tra, Báo
thiếu, phần mới của Kết toán, Trang nghĩa vụ) do UI Designer vẽ thành HTML tĩnh
trong `docs/design/screens/` trước khi Frontend Dev dựng lát tương ứng. Các màn
còn lại bám theo trang PDF mà SAD mục 10 dẫn. Người yêu cầu xem kết quả trên web
app chạy thật ở cuối mỗi lát và yêu cầu chỉnh nếu cần **[Đề xuất]**.

### 4.10 Chạy thử

Một lệnh dựng DB, chạy migration, nạp danh sách ngân hàng, bật máy chủ và web
app. Một lệnh chạy toàn bộ kiểm thử. Có script nạp dữ liệu mẫu: trip bốn người
theo ví dụ trang 35 của mockup, và một trip chạm giới hạn 50 thành viên, 2.000
khoản (NFR-PERF-06) để xem web app còn dùng được không.

## 5. Các cách đã cân nhắc

### 5.1 Client đầu tiên và nơi chạy

| Cách | Được | Mất | Kết quả |
|---|---|---|---|
| App iPhone như SAD | Đúng tài liệu | Máy này không dựng được | Loại |
| Web app, đưa lên mạng cho nhóm thật | Dùng thật trên điện thoại | Cần đăng nhập thật, hosting, qua cổng pháp lý | Để sau |
| **Web app chạy trên máy này, đăng nhập giả** | Đi hết luồng và kiểm AC ngay; không cần tài khoản hay tên miền | Chưa ai ngoài máy này dùng được | **[Đã chốt]** |

### 5.2 Cách đội làm việc

| Cách | Được | Mất | Kết quả |
|---|---|---|---|
| Tuần tự theo lát: Backend → Frontend → QA → Reviewer | Ít rủi ro ghép nối nhất | Chậm nhất | Loại |
| Song song theo vai, ghép ở cuối | Nhanh nhất | Lệch nhau chỉ lộ ở cuối, lúc sửa đắt nhất | Loại |
| **Hợp đồng trước, rồi song song trong từng lát** | Lệch nhau lộ ngay trong lát; xong lát nào có thứ chạy được lát đó | Phải giữ hợp đồng API ổn định trong lúc một lát đang làm | **[Đã chốt]** |

## 6. Đội và cách làm việc

### 6.1 Vai

Mỗi vai là một agent. **[Đã chốt]** ý "mỗi agent một thành viên"; danh sách vai
là **[Đề xuất]**.

| Vai | Việc | Được ghi vào |
|---|---|---|
| Tech Lead (phiên chính) | Lập kế hoạch, giao việc, ghép kết quả, quyết khi hai vai lệch nhau, báo người yêu cầu | Mọi nơi |
| Architect | Hợp đồng OpenAPI, migration, thay đổi hợp đồng giữa các lát | `docs/api/`, `apps/server/migrations/` |
| UI Designer | Sáu màn chưa có trong mockup | `docs/design/` |
| Backend Dev | `packages/core`, `apps/server` và kiểm thử của chúng | `packages/core/`, `apps/server/` |
| Frontend Dev | `apps/web` và kiểm thử đơn vị của nó | `apps/web/` |
| QA | Kiểm thử đầu cuối theo AC; bảng đối chiếu AC → kiểm thử | `e2e/`, `docs/qa/` |
| Reviewer | Đọc thay đổi của lát, tìm lỗi đúng sai và lỗi bảo mật; không sửa mã | Không ghi mã |

Quy tắc:

- Một agent chỉ ghi trong thư mục của vai mình. Nhờ vậy Backend Dev và Frontend
  Dev chạy cùng lúc trên một cây thư mục mà không giẫm nhau.
- Trong lúc một lát đang làm, hợp đồng API không đổi. Cần đổi thì báo Tech Lead;
  Architect sửa, rồi cả hai bên cập nhật.
- Mỗi lần giao việc là một agent mới, không nhớ lần trước. Thứ nối các lần là
  bản mô tả vai, hợp đồng API, tài liệu này và mã đã commit.
- Backend Dev và Frontend Dev viết kiểm thử trước, mã sau.
- Phát hiện của Reviewer và QA quay về đúng vai đã viết phần đó để sửa.

### 6.2 Các lát

Lát 0 làm một lần. Từ lát 1, mỗi lát: Backend Dev và Frontend Dev song song →
QA → Reviewer → sửa → commit → báo người yêu cầu.

| Lát | Nội dung | AC kiểm được |
|---|---|---|
| 0. Nền | `git init`; khung ba gói; Docker Compose; hợp đồng OpenAPI đầy đủ; migration; sáu màn thiết kế; toàn bộ thuật toán tiền và bộ phân tích câu trong `packages/core` kèm kiểm thử theo tính chất | AC-F02-01; phần tính của AC-F05-01, 02, 12, 13 |
| 1. Vào app và lập trip | Đăng nhập thử; lớp đồng hồ và `dev/clock`, `dev/jobs` (tác vụ đầu tiên: hết hạn lời mời); màn giải thích dữ liệu nhóm; **Tôi** (tên hiển thị); tạo trip, đổi tên, ngày; người chỉ tên, đổi tên hiển thị; lời mời bằng link, QR, mã 6 ký tự; chấp nhận lời mời | AC-F05-06, 19, 30; AC-PRI-01 |
| 2. Ghi và chia khoản | Composer, bản xem trước, ba cách chia, lưu, hoàn tác, sửa, xoá, lịch sử; bảng trip, số dư tạm; bản lưu tạm trong IndexedDB, `changes` theo con trỏ và luồng sự kiện để các tab thấy nhau | AC-F02-07; AC-F05-01, 28, 29 |
| 3. Kiểm tra và khoá | Chốt trip, 24 giờ chỉ xem, báo thiếu, mở lại, vòng 3, khoá; các tác vụ hẹn giờ còn lại của trip; hộp thông báo | AC-F05-08, 10, 11, 20, 21, 31 |
| 4. Kết toán và trả nợ | Kết toán khi khoá; khoản nợ; tài khoản nhận tiền; VietQR; báo trả, xác nhận, phủ nhận, trả một phần, xác nhận thay, tự xác nhận (nhãn trong trip); mục **Nợ**; nhắc nợ; `SETTLED` | AC-F05-02, 04, 05, 09, 12 tới 17, 22, 32, 33; AC-PRI-02 |
| 5. Người chỉ tên và chia lẻ | Trang nghĩa vụ, gồm nhãn tự xác nhận; tạo lại và thu hồi link; gắn người chỉ tên vào tài khoản; chia một khoản không tạo trip; nút **+** khi chưa có trip mở | AC-F05-03, 18, 23, 27, 34 |
| 6. Mất mạng | `outbox`, `drafts`, số dư tạm tính cả khoản chờ, câu báo cần mạng | AC-F05-24, 25, 26 |
| 7. Hoàn thiện | Xoá tài khoản và chuyển quyền chủ trip; xoá trip; giới hạn tần suất; giới hạn 50 thành viên và 2.000 khoản; soát bảo mật toàn bộ theo SAD mục 7; chạy lại mọi AC; bảng đối chiếu cuối | AC-PRI-03; toàn bộ |

Người lập kế hoạch được dời một việc sang lát sớm hơn nếu một AC của lát đó cần
nó, miễn mỗi lát vẫn tự đạt điều kiện xong ở dưới.

Một lát chỉ xong khi: mọi kiểm thử của kho mã chạy qua (không chỉ của lát đó),
các AC của lát có kiểm thử đầu cuối chạy qua, Reviewer không còn phát hiện mức
nghiêm trọng nào để mở, và mã đã commit.

**[Đề xuất]** Sau mỗi lát Tech Lead báo ngắn cho người yêu cầu (làm được gì, AC
nào qua, còn gì) rồi làm tiếp lát kế mà không chờ. Người yêu cầu chen vào được
bất cứ lúc nào.

### 6.3 Kiểm thử

| Tầng | Kiểm gì |
|---|---|
| `packages/core`, theo tính chất | Tổng phần chia sau làm tròn bằng tổng chi; phần dư chủ trip không âm và nhỏ hơn số thành viên; tổng số dư ròng bằng 0; không quá n − 1 khoản chuyển; cùng đầu vào cho cùng kết quả; ví dụ của `plan.md` và trang 35 mockup |
| `apps/server`, với PostgreSQL thật | Từng điểm cuối; ma trận phân quyền SAD 7.2, gồm `404` cho người ngoài trip; gửi lại không trùng; hai tác vụ khoá chạy cùng lúc chỉ tạo một bộ khoản nợ; các mốc thời gian qua đồng hồ thử |
| Đầu cuối, Playwright | Từng AC ở mục 2.4, mỗi thành viên một ngữ cảnh trình duyệt; mất mạng; trang nghĩa vụ không quá 200 KB và đủ tiêu đề phản hồi |

## 7. Để lại cho người dựng

Lớp truy vấn DB; thư viện định tuyến và quản lý trạng thái của web; cách bố trí
file trong từng gói; cơ chế mang mã phiên cho luồng sự kiện (miễn không để mã
phiên sống lâu trong URL); thư viện vẽ QR; nơi lưu bộ đếm giới hạn tần suất
(miễn không nằm trong bộ nhớ tiến trình); câu chữ giao diện cụ thể; danh sách từ
khoá danh mục.

## 8. Rủi ro và việc còn mở

| Việc | Hệ quả | Cách xử lý ở vòng này |
|---|---|---|
| Các quyết định AD của SAD chưa có đội kỹ thuật thật duyệt | Có thể phải đổi sau | Dùng như đã viết; Reviewer ghi lại chỗ thấy bất ổn |
| Câu chữ riêng tư chưa qua pháp lý (OI-40) | Không phát hành được | Ghi rõ là bản nháp ngay trên màn hình |
| Giữ tên người đã xoá tài khoản (OI-45) | PV-06 có thể phải đổi | Làm theo PV-06; chưa làm phương án "Thành viên đã rời" |
| Mã BIN ngân hàng sai | VietQR chuyển nhầm nơi | Đối chiếu nguồn công khai; kiểm thử với chuỗi mẫu; người trả luôn được nhắc đối chiếu tên (FR-F05-26e) |
| Đăng nhập giả không phải bảo mật | Ai mở được máy chủ thử là đóng vai được bất kỳ ai | Chỉ nghe `127.0.0.1`; tắt mặc định; kiểm thử việc tắt |
| Số đo hiệu năng trên trình duyệt không thay cho cổng 1 | Cổng 1 của SRS vẫn mở | Ghi số đo tham khảo, nói rõ không phải số đo của cổng 1 |
