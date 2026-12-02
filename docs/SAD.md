# Dán (Mon-poche) — Phân tích và thiết kế hệ thống (SA&D)

| Mục | Giá trị |
|---|---|
| Phiên bản | 0.2 (bản nháp; khớp với SRS 0.8) |
| Ngày | 2026-11-14 |
| Phạm vi | **Bản đầu**: F02 tối thiểu và F05 (chuyến đi, chia nợ) |
| Tài liệu gốc | `docs/SRS.md` bản 0.8 |
| Trạng thái | Đề xuất thiết kế. Chưa có đội kỹ thuật nào duyệt; chưa có mã nguồn hay phép đo |

Tài liệu này đi tiếp chuỗi trong `plan.md`: thiết kế thực thể → API → thiết kế
mức cao. SRS trả lời "hệ thống phải làm gì"; tài liệu này trả lời "hệ thống
được chia thành những phần nào và các phần nói chuyện với nhau ra sao".

---

## 1. Giới thiệu

### 1.1 Mục đích và người đọc

Người đọc là người cần hiểu cấu trúc bên trong của bản đầu: lập trình viên, kiểm
thử, người rà soát bảo mật. Đọc xong phải lập được kế hoạch triển khai mà không
cần hỏi lại về kiến trúc, dữ liệu hay giao diện lập trình.

### 1.2 Phạm vi

Theo quyết định PM-05 và PM-06 của SRS, tài liệu chỉ thiết kế bản đầu:

- Trong phạm vi: đăng nhập, trip, thành viên, lời mời, ghi khoản bằng chữ, chia,
  kiểm tra, khoá, kết toán, trả nợ hai bước, mục Nợ, tài khoản nhận tiền, link
  web cho người chỉ tên, ghi khi mất mạng, chia một khoản không tạo trip.
- Ngoài phạm vi: Sổ, lịch, sticker, giọng nói, ảnh, hoá đơn, AI, recap, quỹ, ví
  chung, ngân sách, thống kê, khoản định kỳ, widget, gói Pro.

Thiết kế phải không chặn đường cho các flow sau, nhưng không dựng sẵn chúng.

### 1.3 Quy ước

- `AD-nn` quyết định kiến trúc; `D-OI-nn` vấn đề thiết kế còn mở.
- Mã `FR-`, `AC-`, `BR-`, `NFR-`, `ID-`, `PV-`, `AT-`, `OI-` là của SRS.
- Sơ đồ viết bằng Mermaid; xem bằng `docs/diagrams.html?file=SAD.md`.
- Tên bảng, cột, đường dẫn API viết bằng tiếng Anh; phần giải thích bằng tiếng Việt.
- **Mọi lựa chọn công nghệ ở mục 3.1 là đề xuất của người soạn.** SRS cố ý không
  chọn công nghệ (C-08); tài liệu thiết kế thì buộc phải chọn. Đội kỹ thuật có
  quyền đổi, miễn giữ được các ràng buộc ở cột "Ràng buộc phải giữ".

---

## 2. Phân tích hệ thống

### 2.1 Sơ đồ ngữ cảnh (DFD mức 0)

```mermaid
flowchart LR
  OWN["Chủ trip"]
  MEM["Thành viên có app"]
  GST["Người chỉ tên"]
  SYS(("Hệ thống Dán<br/>bản đầu"))
  APPLE["Apple: đăng nhập,<br/>thông báo đẩy"]
  BANK["Ứng dụng ngân hàng"]
  CHAT["Zalo qua bảng chia sẻ iOS"]

  OWN -- "trip, thành viên, khoản chi, lệnh chốt" --> SYS
  SYS -- "số dư, kết toán, báo thiếu" --> OWN
  MEM -- "khoản chi, báo thiếu, báo trả, xác nhận" --> SYS
  SYS -- "phần chia, khoản nợ, VietQR, nhắc nợ" --> MEM
  SYS -- "trang nghĩa vụ và VietQR" --> GST
  SYS -- "mã định danh cần kiểm tra, thông báo cần gửi" --> APPLE
  APPLE -- "kết quả kiểm tra danh tính" --> SYS
  OWN -- "link mời, link web" --> CHAT
  MEM -. "quét VietQR, chuyển khoản" .-> BANK
  GST -. "quét VietQR, chuyển khoản" .-> BANK
```

Dán không có luồng dữ liệu nào với ngân hàng. Mũi tên đứt là việc người dùng
tự làm ngoài hệ thống (C-04).

### 2.2 DFD mức 1

```mermaid
flowchart TB
  U["Chủ trip / Thành viên"]
  G["Người chỉ tên"]

  P1(["1. Xác thực và hồ sơ"])
  P2(["2. Quản lý trip và thành viên"])
  P3(["3. Ghi và chia khoản chi"])
  P4(["4. Kiểm tra và khoá trip"])
  P5(["5. Kết toán"])
  P6(["6. Theo dõi trả nợ"])
  P7(["7. Thông báo và nhắc"])
  P8(["8. Trang web nghĩa vụ"])

  D1[("D1 Người dùng,<br/>tài khoản nhận tiền")]
  D2[("D2 Trip, thành viên,<br/>lời mời")]
  D3[("D3 Khoản chi,<br/>quy tắc chia, lịch sử")]
  D4[("D4 Báo thiếu")]
  D5[("D5 Khoản nợ,<br/>lần trả")]

  U --> P1 --> D1
  U --> P2 --> D2
  U --> P3 --> D3
  D2 --> P3
  U --> P4
  D3 --> P4
  P4 --> D4
  P4 --> D2
  D2 --> P5
  D3 --> P5
  P5 --> D5
  U --> P6
  D1 --> P6
  P6 --> D5
  D5 --> P7
  D4 --> P7
  P7 --> U
  D5 --> P8
  D1 --> P8
  P8 --> G
```

### 2.3 Mô hình miền (class diagram)

```mermaid
classDiagram
  class User {
    +UUID id
    +String appleSubject
    +String displayName
    +deleteAccount()
  }
  class PayoutAccount {
    +String bankCode
    +String accountNumber
    +String holderName
  }
  class Trip {
    +UUID id
    +String name
    +TripKind kind
    +TripStatus status
    +int reviewRound
    +DateTime reviewDeadline
    +startReview()
    +reopen()
    +lock()
    +settle()
  }
  class TripMember {
    +UUID id
    +String displayName
    +bool isOwner
    +bool isNameOnly()
    +attachUser(user)
  }
  class Invitation {
    +String tokenHash
    +String code
    +DateTime expiresAt
    +accept(user)
  }
  class Expense {
    +UUID id
    +String name
    +long amountMinor
    +SplitKind splitKind
    +edit(patch)
  }
  class ExpenseShare {
    +int weight
    +long exactMinor
  }
  class ExpenseHistory {
    +String field
    +String oldValue
    +String newValue
  }
  class MissingReport {
    +String description
    +long estimatedMinor
    +int reviewRound
    +ReportStatus status
    +resolve(decision)
  }
  class Settlement {
    +compute(trip)
  }
  class Debt {
    +long amountMinor
    +long paidMinor
    +DebtStatus status
    +reportPaid(actor)
    +confirm(actor)
  }
  class Repayment {
    +long amountMinor
    +DateTime reportedAt
    +DateTime confirmedAt
    +bool byProxy
    +bool selfConfirmed
  }

  User "1" --> "0..1" PayoutAccount : nhận tiền qua
  User "0..1" --> "*" TripMember : là
  TripMember "0..1" --> "0..1" PayoutAccount : người chỉ tên nhận qua
  Trip "1" *-- "1..*" TripMember : gồm
  Trip "1" *-- "*" Invitation : có
  Trip "1" *-- "*" Expense : chứa
  Trip "1" *-- "*" MissingReport : bị báo thiếu
  Trip "1" *-- "*" Debt : kết toán thành
  Expense "1" *-- "1..*" ExpenseShare : chia cho
  Expense "1" *-- "*" ExpenseHistory : lịch sử
  Expense "*" --> "1" TripMember : người trả
  ExpenseShare "*" --> "1" TripMember : người chịu
  MissingReport "*" --> "1" TripMember : người báo
  Debt "*" --> "1" TripMember : người trả
  Debt "*" --> "1" TripMember : người nhận
  Debt "1" *-- "*" Repayment : được trả bằng
  Settlement ..> Trip : đọc
  Settlement ..> Debt : tạo
```

Kiểu liệt kê:

| Kiểu | Giá trị |
|---|---|
| `TripKind` | `TRIP` chuyến đi thường; `SINGLE` chia một khoản không tạo trip (AD-08) |
| `TripStatus` | `OPEN`, `IN_REVIEW`, `LOCKED`, `SETTLED` |
| `SplitKind` | `EQUAL_ALL`, `EQUAL_SUBSET`, `EXACT` |
| `ReportStatus` | `PENDING`, `ADDED`, `REJECTED`, `UNRESOLVED_AT_LOCK` |
| `DebtStatus` | `PENDING`, `REPORTED`, `PARTIAL`, `PAID` |

### 2.4 Activity: ghi và chia một khoản

```mermaid
flowchart TD
  S(["Nhấn nút thêm"]) --> A{"Đang ở trip<br/>trạng thái OPEN?"}
  A -- "Không" --> A1["Chọn trip đang mở<br/>hoặc Chia một khoản"]
  A1 --> B
  A -- "Có" --> B["Nhập câu, ví dụ: lẩu 600k An trả chia 4"]
  B --> C["Phân tích trên máy:<br/>tên, tiền, người trả, cách chia"]
  C --> D["Bản xem trước sửa được"]
  D --> E{"Tổng phần chia<br/>bằng tổng khoản?"}
  E -- "Không" --> D
  E -- "Có" --> F["Người dùng chọn Lưu vào trip"]
  F --> G["Tạo mã khoản trên máy,<br/>lưu vào hàng chờ gửi"]
  G --> H{"Có mạng?"}
  H -- "Không" --> I["Hiện nhãn Chờ đồng bộ,<br/>cập nhật số dư tạm trên máy"]
  I --> H
  H -- "Có" --> J["Gửi lên máy chủ"]
  J --> K{"Trip còn OPEN?"}
  K -- "Có" --> L["Lưu, ghi nhật ký thay đổi,<br/>báo các thành viên"]
  L --> Z(["Hiện xác nhận và Hoàn tác"])
  K -- "Không" --> M["Giữ làm bản nháp trên máy"]
  M --> N{"Trip đang IN_REVIEW?"}
  N -- "Có" --> O["Gợi ý báo thiếu,<br/>điền sẵn từ bản nháp"]
  N -- "Không" --> P(["Báo trip đã khoá"])
```

### 2.5 Activity: chốt, kiểm tra, khoá, kết toán

```mermaid
flowchart TD
  S(["Chủ trip chọn Chốt trip"]) --> A["Hiện tổng cuối và cảnh báo"]
  A --> B{"Lựa chọn"}
  B -- "Chưa, vẫn đang đi" --> X(["Trip vẫn OPEN"])
  B -- "Kết thúc trip, gửi kiểm tra" --> C["Tăng vòng kiểm tra,<br/>đặt hạn 24 giờ, trip thành IN_REVIEW"]
  C --> D["Báo thành viên có app"]
  D --> E["24 giờ kiểm tra: trip chỉ xem,<br/>thành viên gửi báo thiếu, chủ trip được báo"]
  E --> F{"Hết 24 giờ, hoặc<br/>chủ trip mở lại sớm"}
  F -- "Không có báo thiếu<br/>đang chờ" --> J["Trip thành LOCKED"]
  F -- "Có báo thiếu,<br/>vòng 1 hoặc 2" --> G["Trip về OPEN: chủ trip bổ sung khoản<br/>hoặc từ chối kèm lý do"]
  G --> S
  F -- "Có báo thiếu,<br/>vòng 3" --> H["Chủ trip xử lý tại chỗ:<br/>bổ sung khoản gắn với báo thiếu,<br/>hoặc từ chối kèm lý do"]
  H --> I["Chủ trip khoá; báo thiếu còn lại<br/>ghi là chưa xử lý khi khoá"]
  I --> J
  J --> K["Tính phần chia chính xác,<br/>làm tròn một lần"]
  K --> L["Tính số dư ròng,<br/>ghép thành danh sách chuyển"]
  L --> M["Tạo các khoản nợ PENDING"]
  M --> N["Báo thành viên,<br/>nhắc người nhận nhập tài khoản"]
  N --> Z(["Hiện kết toán"])
```

Ở vòng 3 trip không mở lại. Chủ trip bổ sung khoản ngay khi trip còn
`IN_REVIEW`; đó là ngoại lệ duy nhất của quy tắc chỉ xem (FR-F05-23b, 24g).

### 2.6 Activity: trả một khoản nợ

```mermaid
flowchart TD
  S(["Khoản nợ PENDING"]) --> A{"Người trả có app?"}
  A -- "Có" --> B["Xem VietQR hoặc thông tin người nhận"]
  A -- "Không" --> B2["Mở link web cá nhân,<br/>xem VietQR"]
  B --> C["Chuyển khoản ngoài app"]
  B2 --> C
  C --> D{"Người trả có app?"}
  D -- "Có" --> E["Báo đã chuyển: REPORTED"]
  D -- "Không" --> F
  E --> F{"Người nhận có app?"}
  F -- "Có" --> G0{"Người nhận trả lời"}
  G0 -- "Đã nhận" --> G["Người nhận xác nhận"]
  G0 -- "Chưa nhận được" --> G1["Về PENDING kèm ghi chú,<br/>báo người trả"]
  G1 --> S
  G0 -- "Im lặng quá 7 ngày" --> H
  F -- "Không" --> H{"Có thành viên có app<br/>khác người trả?"}
  H -- "Có" --> I["Người đó xác nhận thay,<br/>ghi là xác nhận thay"]
  H -- "Không" --> J["Người trả tự xác nhận,<br/>ghi nhãn tự xác nhận"]
  G --> K{"Số đã xác nhận<br/>bằng số nợ?"}
  I --> K
  J --> K
  K -- "Chưa đủ" --> L["PARTIAL, số còn nợ giảm"]
  L --> S
  K -- "Đủ" --> M["PAID"]
  M --> N{"Mọi khoản nợ<br/>của trip đều PAID?"}
  N -- "Có" --> O(["Trip thành SETTLED"])
  N -- "Chưa" --> P(["Chờ các khoản còn lại"])
```

### 2.7 Trạng thái

```mermaid
stateDiagram-v2
  state "Trip" as T {
    [*] --> OPEN
    OPEN --> IN_REVIEW : startReview, vòng tăng 1
    IN_REVIEW --> OPEN : hết 24 giờ có báo thiếu, vòng 1 hoặc 2
    IN_REVIEW --> LOCKED : hết 24 giờ không còn báo thiếu chờ
    IN_REVIEW --> LOCKED : vòng 3, chủ trip xử lý rồi khoá
    LOCKED --> SETTLED : mọi khoản nợ PAID
    SETTLED --> [*]
  }
  state "Khoản nợ" as D {
    [*] --> PENDING
    PENDING --> REPORTED : người trả báo đã chuyển
    PENDING --> PAID : người nhận xác nhận thẳng
    REPORTED --> PAID : xác nhận đủ
    REPORTED --> PENDING : người nhận báo chưa nhận được
    REPORTED --> PARTIAL : xác nhận một phần
    PENDING --> PARTIAL : xác nhận một phần
    PARTIAL --> REPORTED : người trả báo phần còn lại
    PARTIAL --> PAID : xác nhận phần còn lại
    PAID --> [*]
  }
  state "Lời mời" as I {
    [*] --> ACTIVE
    ACTIVE --> ACCEPTED : người nhận chấp nhận
    ACTIVE --> EXPIRED : quá 7 ngày
    ACTIVE --> REVOKED : chủ trip thu hồi
    ACCEPTED --> [*]
    EXPIRED --> [*]
    REVOKED --> [*]
  }
  state "Khoản chi trên máy" as E {
    [*] --> QUEUED
    QUEUED --> SYNCED : máy chủ nhận
    QUEUED --> DRAFT : máy chủ từ chối vì trip không còn OPEN
    SYNCED --> [*]
    DRAFT --> [*]
  }
```

---

## 3. Kiến trúc

### 3.1 Quyết định kiến trúc

Trạng thái của mọi dòng: **đề xuất, chờ đội kỹ thuật duyệt**.

**Cập nhật khởi tạo mã nguồn (2026-12-02):** Theo lựa chọn của chủ dự án,
monorepo dùng Bun workspaces, NestJS cho `backend/`, React Native với Expo cho
`frontend/`. Lựa chọn này thay thế đề xuất Swift/SwiftUI trong AD-03; các yêu cầu
lưu cục bộ và hiệu năng vẫn giữ nguyên, chưa được triển khai hoặc đo kiểm.

| Mã | Quyết định | Lý do | Ràng buộc phải giữ nếu đổi |
|---|---|---|---|
| AD-01 | Ba thành phần: ứng dụng iPhone, dịch vụ máy chủ, cơ sở dữ liệu. Đúng hình `user → service → database` trong `plan.md` | Bản đầu nhỏ; một dịch vụ dễ vận hành và dễ đạt NFR-AVAIL-01 | Dịch vụ không giữ trạng thái trong bộ nhớ, để chạy được nhiều bản |
| AD-02 | Máy chủ là nơi duy nhất quyết định trạng thái trip, số dư, khoản nợ. Ứng dụng chỉ hiển thị và giữ bản lưu tạm | Tiền của nhiều người; không được để hai máy tính ra hai kết quả | BR-02, BR-04, BR-15 chỉ tính ở một nơi |
| AD-03 | Ứng dụng viết bằng React Native với Expo; lưu cục bộ bằng SQLite vẫn là đề xuất | Chủ dự án chọn React Native; phạm vi bản đầu vẫn theo SRS | Mở trip đã lưu trong 1 giây khi mất mạng (NFR-PERF-02) |
| AD-04 | Giao diện lập trình kiểu REST, dữ liệu JSON qua HTTPS, có số phiên bản trong đường dẫn | Đơn giản, dễ kiểm thử, hợp với bảng API trong `plan.md` | Mọi lệnh ghi phải gửi lại được mà không trùng (NFR-REL-06) |
| AD-05 | Cơ sở dữ liệu quan hệ có giao dịch, đề xuất PostgreSQL | Kết toán và trả nợ cần cập nhật nhiều bảng trọn vẹn | Giao dịch ACID; sao lưu đạt NFR-REL-05 |
| AD-06 | Tiền lưu bằng số nguyên theo đơn vị nhỏ nhất của tiền tệ, kèm mã tiền tệ. Phần chia lẻ không lưu; chỉ lưu quy tắc chia | BR-01, FR-F05-25a | Không có số thực dấu phẩy động ở bất kỳ đâu trên đường tính tiền |
| AD-07 | Mã của khoản chi do máy người dùng tạo (UUID), đồng thời là khoá chống trùng | FR-F05-30c, BR-11 | Tạo hai lần cùng mã cho ra đúng một bản ghi |
| AD-08 | "Chia một khoản không tạo trip" là một trip loại `SINGLE` chứa đúng một khoản và được khoá ngay khi tạo | Dùng lại toàn bộ kết toán, trả nợ, link web. Khớp ý "ticket nằm trong event" của `plan.md` | Người tạo là chủ trip, nên chịu phần dư đúng như FR-F05-25f |
| AD-09 | Cập nhật tới máy khác: luồng sự kiện một chiều từ máy chủ khi ứng dụng đang mở; thông báo đẩy khi ứng dụng ở nền | NFR-PERF-03 chỉ cam kết khi ứng dụng đang mở | Mất kết nối thì ứng dụng tự hỏi lại phần thay đổi theo con trỏ |
| AD-10 | Trang web cho người chỉ tên do chính dịch vụ máy chủ dựng thành HTML tĩnh, mã VietQR vẽ thành SVG ngay trong trang | FR-F05-27h cấm tài nguyên bên thứ ba; NFR-PERF-04 giới hạn 200 KB | Không có mã chạy của bên thứ ba; không có thông tin nhạy cảm trong thẻ xem trước |
| AD-11 | Các mốc thời gian chạy bằng tác vụ hẹn giờ ở máy chủ, mỗi phút quét một lần | NFR-REL-04 | Chạy lại một tác vụ không gây tác dụng hai lần |
| AD-12 | Số tài khoản ngân hàng mã hoá ở mức trường bằng khoá tách khỏi cơ sở dữ liệu | PV-04 | Bản sao lưu không chứa số tài khoản ở dạng đọc được |
| AD-13 | Ở bản đầu, sửa và xoá khoản cần có mạng; chỉ việc tạo khoản được xếp hàng khi mất mạng | FR-F05-30 chỉ nói về ghi khoản; gộp theo trường đơn giản hơn nhiều khi máy chủ nhận tuần tự | FR-F05-32b: thứ tự do máy chủ xác định |

### 3.2 Thành phần

```mermaid
flowchart TB
  subgraph PHONE["iPhone"]
    UI["Giao diện React Native (Expo)"]
    PARSE["Bộ phân tích câu"]
    STORE[("Kho cục bộ SQLite:<br/>bản lưu tạm trip,<br/>hàng chờ gửi")]
    SYNC["Bộ đồng bộ"]
    UI --> PARSE
    UI --> STORE
    SYNC --> STORE
  end

  subgraph SERVER["Dịch vụ máy chủ"]
    API["Lớp API"]
    AUTH["Xác thực"]
    TRIP["Trip và thành viên"]
    EXP["Khoản chi và lịch sử"]
    REV["Kiểm tra và khoá"]
    SET["Kết toán"]
    DEBT["Trả nợ"]
    NOTI["Thông báo"]
    WEB["Trang web nghĩa vụ"]
    JOB["Tác vụ hẹn giờ"]
    FEED["Luồng sự kiện"]
    API --> AUTH
    API --> TRIP
    API --> EXP
    API --> REV
    API --> DEBT
    REV --> SET
    JOB --> REV
    JOB --> NOTI
    DEBT --> NOTI
    EXP --> FEED
    REV --> FEED
    DEBT --> FEED
  end

  DB[("Cơ sở dữ liệu quan hệ")]
  KMS["Kho khoá mã hoá"]
  APPLEID["Apple: kiểm tra danh tính"]
  APNS["Apple: thông báo đẩy"]
  BROWSER["Trình duyệt của người chỉ tên"]

  SYNC -- "HTTPS, JSON" --> API
  FEED -- "luồng sự kiện" --> SYNC
  AUTH --> APPLEID
  NOTI --> APNS
  APNS --> UI
  TRIP --> DB
  EXP --> DB
  REV --> DB
  SET --> DB
  DEBT --> DB
  DEBT --> KMS
  WEB --> DB
  WEB --> KMS
  BROWSER -- "HTTPS" --> WEB
```

| Thành phần | Trách nhiệm | Yêu cầu chính |
|---|---|---|
| Bộ phân tích câu | Tách tên, số tiền (`35k`, `4tr5`), người trả, cách chia từ câu chữ; chạy hoàn toàn trên máy | FR-F02-02, 03; FR-F05-06; NFR-PERF-01 |
| Kho cục bộ | Bản lưu tạm của trip đã mở; hàng chờ gửi khoản mới | NFR-PERF-02; FR-F05-30 |
| Bộ đồng bộ | Gửi hàng chờ, nhận luồng sự kiện, hỏi lại thay đổi theo con trỏ | FR-F05-30c; NFR-PERF-03 |
| Xác thực | Kiểm tra mã của Apple, cấp phiên, xoá tài khoản | ID-02, ID-09; FR-F05-29 |
| Trip và thành viên | Tạo trip, thêm người chỉ tên, lời mời, mã mời, gắn tài khoản | FR-F05-01 tới 04, 31, 33 |
| Khoản chi và lịch sử | Tạo, sửa, xoá, kiểm tra tổng phần chia, ghi lịch sử | FR-F05-06 tới 09, 32; BR-02 |
| Kiểm tra và khoá | Vòng kiểm tra, báo thiếu, khoá | FR-F05-11, 12, 23, 24 |
| Kết toán | Tính phần chia, làm tròn, số dư ròng, danh sách chuyển | FR-F05-13, 25; BR-04, 05, 15 |
| Trả nợ | Báo trả, xác nhận, làm thay, tài khoản nhận tiền | FR-F05-14 tới 16, 22, 26, 28 |
| Thông báo | Thông báo đẩy và nhắc nợ | FR-F05-12, 17, 28e |
| Trang web nghĩa vụ | Trang chỉ xem cho người chỉ tên | FR-F05-27; NFR-PERF-04 |
| Tác vụ hẹn giờ | Khoá trip hết hạn, nhắc nợ, hết hạn lời mời và link | NFR-REL-04 |
| Luồng sự kiện | Đẩy thay đổi tới ứng dụng đang mở | NFR-PERF-03 |

### 3.3 Triển khai

```mermaid
flowchart LR
  subgraph USERS["Người dùng"]
    IP["iPhone, iOS 17 trở lên"]
    BR["Trình duyệt di động"]
  end
  subgraph EDGE["Lớp biên"]
    TLS["Kết thúc TLS,<br/>giới hạn tần suất"]
  end
  subgraph APPZONE["Vùng ứng dụng"]
    S1["Dịch vụ, bản 1"]
    S2["Dịch vụ, bản 2"]
    W["Tiến trình tác vụ hẹn giờ"]
  end
  subgraph DATAZONE["Vùng dữ liệu"]
    PG[("Cơ sở dữ liệu chính")]
    BK[("Sao lưu,<br/>khôi phục theo thời điểm")]
    KM["Kho khoá"]
  end
  MON["Phép thử từ bên ngoài,<br/>mỗi phút"]
  AP["Dịch vụ của Apple"]

  IP --> TLS
  BR --> TLS
  TLS --> S1
  TLS --> S2
  S1 --> PG
  S2 --> PG
  W --> PG
  PG --> BK
  S1 --> KM
  S2 --> KM
  S1 --> AP
  W --> AP
  MON --> TLS
```

Hai bản của dịch vụ là để một bản hỏng không làm mất dịch vụ (NFR-AVAIL-01).
Nơi đặt máy chủ chưa quyết, vì phụ thuộc kết luận pháp lý ở OI-45.

---

## 4. Thiết kế dữ liệu

### 4.1 Lược đồ vật lý của bản đầu

```mermaid
erDiagram
  users ||--o| payout_accounts : "có"
  users ||--o{ devices : "dùng"
  users ||--o{ sessions : "có"
  users |o--o{ trip_members : "là"
  trips ||--|{ trip_members : "gồm"
  trip_members ||--o| payout_accounts : "người chỉ tên có"
  trips ||--o{ invitations : "có"
  trips ||--o{ expenses : "chứa"
  expenses ||--|{ expense_shares : "chia"
  expenses ||--o{ expense_history : "lịch sử"
  trip_members ||--o{ expense_shares : "chịu"
  trips ||--o{ missing_reports : "bị báo thiếu"
  trips ||--o{ debts : "kết toán thành"
  debts ||--o{ repayments : "được trả bằng"
  trips ||--o{ change_log : "ghi thay đổi"

  users {
    uuid id PK
    text apple_subject UK
    text display_name
    timestamptz created_at
    timestamptz deleted_at
  }
  devices {
    uuid id PK
    uuid user_id FK
    text apns_token
    timestamptz updated_at
  }
  sessions {
    uuid id PK
    uuid user_id FK
    text refresh_token_hash
    timestamptz expires_at
  }
  payout_accounts {
    uuid id PK
    uuid user_id FK "một trong hai"
    uuid trip_member_id FK "một trong hai"
    text bank_code
    bytea account_number_enc
    text holder_name
    uuid entered_by FK
    timestamptz updated_at
  }
  trips {
    uuid id PK
    text kind "TRIP hoặc SINGLE"
    text name
    char currency "3 ký tự"
    bigint budget_minor
    date start_date
    date end_date
    text status
    smallint review_round
    timestamptz review_deadline
    timestamptz locked_at
    timestamptz settled_at
    bigint version
  }
  trip_members {
    uuid id PK
    uuid trip_id FK
    uuid user_id FK "trống nếu chỉ tên"
    text display_name
    boolean is_owner
    text web_token_hash
    timestamptz web_token_expires_at
    bigint rounded_share_minor "ghi khi khoá"
    bigint paid_minor "ghi khi khoá"
  }
  invitations {
    uuid id PK
    uuid trip_id FK
    uuid for_member_id FK "khi gắn người chỉ tên"
    text token_hash UK
    char code "6 ký tự"
    text status
    timestamptz expires_at
  }
  expenses {
    uuid id PK "do máy tạo"
    uuid trip_id FK
    uuid payer_member_id FK
    uuid created_by_member_id FK
    text name
    text category
    bigint amount_minor
    text split_kind
    timestamptz spent_at
    text note
    bigint version
    timestamptz deleted_at
  }
  expense_shares {
    uuid expense_id FK
    uuid member_id FK
    integer weight "cho EQUAL"
    bigint exact_minor "cho EXACT"
  }
  expense_history {
    uuid id PK
    uuid expense_id FK
    uuid actor_member_id FK
    text field
    text old_value
    text new_value
    bigint server_seq
    timestamptz created_at
  }
  missing_reports {
    uuid id PK
    uuid trip_id FK
    uuid reporter_member_id FK
    text description
    bigint estimated_minor
    smallint review_round
    text status
    text reject_reason
    uuid added_expense_id FK
  }
  debts {
    uuid id PK
    uuid trip_id FK
    uuid from_member_id FK
    uuid to_member_id FK
    bigint amount_minor
    bigint paid_minor
    text status
    boolean auto_remind
    smallint reminders_sent
    timestamptz last_reminded_at
  }
  repayments {
    uuid id PK "do máy tạo"
    uuid debt_id FK
    bigint amount_minor
    uuid reported_by_member_id FK
    timestamptz reported_at
    uuid confirmed_by_member_id FK
    timestamptz confirmed_at
    boolean by_proxy
    boolean self_confirmed
    timestamptz disputed_at "người nhận báo chưa nhận"
    text dispute_note
  }
  change_log {
    bigint seq PK
    uuid trip_id FK
    text entity
    uuid entity_id
    text op
    timestamptz created_at
  }
```

### 4.2 Ràng buộc và chỉ mục

| Bảng | Ràng buộc | Lý do |
|---|---|---|
| `users` | `apple_subject` duy nhất | Một tài khoản Apple ứng với một người dùng |
| `payout_accounts` | Đúng một trong `user_id`, `trip_member_id` có giá trị; mỗi chủ có tối đa một dòng | FR-F05-26a, 28c |
| `trips` | `status` thuộc bốn giá trị; `review_round` từ 0 tới 3; `kind = SINGLE` thì có đúng một khoản chi | FR-F05-24g; AD-08 |
| `trip_members` | Mỗi trip có đúng một `is_owner = true`; `(trip_id, user_id)` duy nhất khi `user_id` có giá trị; tối đa 50 dòng mỗi trip | FR-F05-25c; NFR-PERF-06 |
| `invitations` | `token_hash` duy nhất; `(code)` duy nhất trong các lời mời đang `ACTIVE` | FR-F05-33 |
| `expenses` | `amount_minor > 0`; `payer_member_id` thuộc cùng trip; tối đa 2.000 dòng chưa xoá mỗi trip | NFR-PERF-06 |
| `expense_shares` | Khoá chính `(expense_id, member_id)`; với `EXACT`, tổng `exact_minor` bằng `amount_minor` của khoản | BR-02 |
| `debts` | `from_member_id` khác `to_member_id`; `0 ≤ paid_minor ≤ amount_minor` | BR-05 |
| `repayments` | `amount_minor > 0`; tổng các dòng đã xác nhận của một khoản nợ không vượt `amount_minor` | FR-F05-22e |
| `change_log` | `seq` tăng dần toàn cục; chỉ mục `(trip_id, seq)` | Con trỏ đồng bộ |

Ràng buộc tổng (tổng phần chia, tổng lần trả) được kiểm trong cùng giao dịch với
lệnh ghi, vì không biểu diễn được bằng ràng buộc cột đơn.

Chỉ mục chính: `expenses(trip_id, deleted_at)`, `debts(from_member_id, status)`,
`debts(to_member_id, status)`, `trip_members(user_id)`,
`trips(status, review_deadline)` cho tác vụ khoá,
`debts(status, last_reminded_at)` cho tác vụ nhắc.

### 4.3 Kho cục bộ trên máy

| Bảng cục bộ | Nội dung | Ghi chú |
|---|---|---|
| `cached_trips`, `cached_members`, `cached_expenses`, `cached_debts` | Bản sao chỉ đọc của dữ liệu máy chủ | Thay thế theo con trỏ `change_log.seq` |
| `outbox` | Khoản chi mới chờ gửi: mã, nội dung, số lần thử | Chỉ chứa lệnh tạo khoản (AD-13) |
| `drafts` | Khoản bị máy chủ từ chối vì trip không còn `OPEN` | FR-F05-30e |
| `sync_state` | Con trỏ `seq` của từng trip | — |

Số dư tạm hiển thị trên máy = số dư từ máy chủ cộng tác động của các dòng trong
`outbox`, và được ghi rõ là chưa đồng bộ (FR-F05-30b).

### 4.4 Ánh xạ với ERD của SRS

| Thực thể trong SRS | Bảng | Khác biệt |
|---|---|---|
| USER | `users`, `devices`, `sessions` | Tách thiết bị và phiên |
| TRIP, TRIP_MEMBER | `trips`, `trip_members` | Thêm `kind` (AD-08); ghi sẵn phần chia đã làm tròn khi khoá |
| EXPENSE, EXPENSE_ALLOCATION | `expenses`, `expense_shares` | Lưu quy tắc chia thay cho số tiền đã chia (AD-06) |
| EDIT_HISTORY | `expense_history` | Thêm `server_seq` |
| DEBT, REPAYMENT, PAYOUT_ACCOUNT, MISSING_REPORT, INVITATION | cùng tên | — |
| WALLET, CATEGORY, TAG và các thực thể còn lại | Chưa có | Ngoài bản đầu. `expenses.category` tạm là chữ |

---

## 5. Thiết kế API

### 5.1 Quy ước chung

- Gốc: `/v1`. Dữ liệu JSON, mã hoá UTF-8. Thời gian theo ISO 8601, giờ UTC.
- Xác thực: tiêu đề `Authorization: Bearer <mã phiên>`. Trang web `/s/{token}` không cần đăng nhập.
- Tiền: số nguyên `amount_minor` kèm `currency`. Không bao giờ gửi số thập phân.
- Chống trùng: lệnh tạo khoản dùng `PUT` với mã do máy tạo. Các lệnh `POST` thay đổi trạng thái mang tiêu đề `Idempotency-Key`; máy chủ nhớ kết quả 24 giờ.
- Đồng thời: lệnh sửa gửi `base_version`; máy chủ vẫn áp theo thứ tự nhận (FR-F05-32b) và trả về các trường đã bị người khác đổi kể từ `base_version`.
- Phân quyền kiểm ở máy chủ cho mọi lệnh (FR-F05-26d).

Dạng lỗi:

```json
{
  "error": {
    "code": "TRIP_NOT_OPEN",
    "message": "Trip đang kiểm tra, không thêm khoản được.",
    "details": { "trip_status": "IN_REVIEW", "review_deadline": "2026-11-15T09:00:00Z" }
  }
}
```

| Mã HTTP | `code` | Khi nào |
|---|---|---|
| 400 | `VALIDATION_FAILED` | Thiếu trường, số tiền không dương |
| 400 | `SHARES_MISMATCH` | Tổng phần chia khác tổng khoản (BR-02) |
| 401 | `UNAUTHENTICATED` | Thiếu hoặc hết hạn phiên |
| 403 | `FORBIDDEN` | Không phải thành viên, hoặc không đủ quyền |
| 403 | `PROXY_NOT_ALLOWED` | Người trả tự xác nhận khi còn thành viên có app khác (FR-F05-28a) |
| 404 | `NOT_FOUND` | Không tồn tại, hoặc người gọi không được biết là có tồn tại |
| 409 | `TRIP_NOT_OPEN` | Ghi, sửa, xoá khoản khi trip không `OPEN` (FR-F05-23) |
| 409 | `REVIEW_BLOCKED` | Khoá khi còn báo thiếu ở vòng 1 hoặc 2 (FR-F05-24b) |
| 409 | `LIMIT_EXCEEDED` | Quá 50 thành viên hoặc 2.000 khoản |
| 410 | `INVITATION_EXPIRED` | Lời mời hoặc mã mời quá hạn |
| 429 | `RATE_LIMITED` | Quá tần suất (FR-F05-27i, 33d) |

### 5.2 Danh sách điểm cuối

**Xác thực và hồ sơ**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| POST | `/auth/apple` | Đổi mã của Apple lấy phiên; tạo người dùng nếu mới | ID-02, FR-F05-29 |
| POST | `/auth/refresh` | Làm mới phiên | — |
| GET, PATCH | `/me` | Xem, đổi tên hiển thị | ID-03 |
| DELETE | `/me` | Xoá tài khoản | ID-09, PV-06 |
| PUT, DELETE | `/me/payout-account` | Nhập, xoá tài khoản nhận tiền | FR-F05-26a, PV-05 |
| PUT | `/me/devices/{deviceId}` | Đăng ký mã thông báo đẩy | PV-10 |

**Trip và thành viên**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| POST | `/trips` | Tạo trip; `kind: SINGLE` kèm một khoản để chia lẻ | FR-F05-01, 19 |
| GET | `/trips` | Trip của tôi | — |
| GET | `/trips/{tripId}` | Chi tiết, thành viên, số dư tạm | FR-F05-10 |
| PATCH | `/trips/{tripId}` | Đổi tên, ngày, ngân sách; chỉ chủ trip, chỉ khi `OPEN` | FR-F05-01 |
| DELETE | `/trips/{tripId}` | Xoá trip; chỉ chủ trip | PV-06 |
| POST | `/trips/{tripId}/members` | Thêm người chỉ tên | FR-F05-02 |
| PATCH | `/trips/{tripId}/members/{memberId}` | Đổi tên hiển thị | — |
| POST | `/trips/{tripId}/invitations` | Tạo link mời và mã 6 ký tự; tuỳ chọn `for_member_id` để gắn người chỉ tên | FR-F05-02, 31a, 33a |
| POST | `/invitations/accept` | Chấp nhận bằng `token` hoặc `code` | FR-F05-31b, 33b |
| PUT | `/trips/{tripId}/members/{memberId}/payout-account` | Chủ trip nhập thay người chỉ tên | FR-F05-28c |
| POST | `/trips/{tripId}/members/{memberId}/web-link` | Tạo hoặc tạo lại link web; link cũ mất hiệu lực | FR-F05-27e |

**Khoản chi**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| PUT | `/trips/{tripId}/expenses/{expenseId}` | Tạo khoản; gửi lại không trùng | FR-F05-06, 09, 30c |
| PATCH | `/trips/{tripId}/expenses/{expenseId}` | Sửa theo trường | FR-F05-32 |
| DELETE | `/trips/{tripId}/expenses/{expenseId}` | Xoá mềm; cũng dùng cho Hoàn tác | FR-F02-09b, FR-F05-32a |
| GET | `/trips/{tripId}/expenses` | Danh sách | FR-F05-10 |
| GET | `/trips/{tripId}/expenses/{expenseId}/history` | Lịch sử thay đổi | FR-F05-32c |

**Kiểm tra và khoá**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| POST | `/trips/{tripId}/review` | Gửi kiểm tra: `OPEN → IN_REVIEW` | FR-F05-11, 12 |
| POST | `/trips/{tripId}/missing-reports` | Báo thiếu khoản | FR-F05-24a, 24e |
| GET | `/trips/{tripId}/missing-reports` | Danh sách báo thiếu | FR-F05-24f |
| POST | `/missing-reports/{reportId}/resolve` | Chủ trip: `ADDED` kèm mã khoản, hoặc `REJECTED` kèm lý do | FR-F05-24f |
| POST | `/trips/{tripId}/reopen` | Chủ trip mở lại sớm khi đã có báo thiếu, vòng 1 hoặc 2 | FR-F05-24c |
| POST | `/trips/{tripId}/force-lock` | Chủ trip khoá ở vòng 3, kể cả khi còn báo thiếu | FR-F05-24g |

Ở vòng 3, `PUT /trips/{tripId}/expenses/{expenseId}` được chấp nhận dù trip đang
`IN_REVIEW`, với ba điều kiện: người gọi là chủ trip, `review_round = 3`, và nội
dung có `resolves_report_id` trỏ tới một báo thiếu `PENDING` của trip. Máy chủ
lưu khoản và chuyển báo thiếu sang `ADDED` trong cùng một giao dịch.

**Kết toán và trả nợ**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| GET | `/trips/{tripId}/settlement` | Đã trả, phần chia, số dư ròng, danh sách chuyển | FR-F05-13 |
| GET | `/debts?role=payer\|payee&status=` | Mục Nợ của tôi | FR-F05-16 |
| GET | `/debts/{debtId}` | Chi tiết; có tài khoản người nhận và dữ liệu VietQR nếu người gọi là người trả | FR-F05-14, 26d |
| POST | `/debts/{debtId}/report-paid` | Báo đã chuyển, đủ hoặc một phần | FR-F05-22a, 22e |
| POST | `/debts/{debtId}/confirm` | Xác nhận đã nhận; máy chủ tự xác định là thường, làm thay hay tự xác nhận | FR-F05-22b, 22d, 28 |
| POST | `/debts/{debtId}/dispute` | Người nhận báo chưa nhận được, kèm ghi chú: `REPORTED → PENDING` | FR-F05-22f |
| PATCH | `/debts/{debtId}/reminders` | Bật, tắt tự nhắc | FR-F05-17 |

**Đồng bộ và web**

| Lệnh | Đường dẫn | Việc | Yêu cầu |
|---|---|---|---|
| GET | `/trips/{tripId}/changes?since={seq}` | Thay đổi kể từ con trỏ | AD-09 |
| GET | `/trips/{tripId}/stream` | Luồng sự kiện khi ứng dụng đang mở | NFR-PERF-03 |
| GET | `/s/{token}` | Trang HTML nghĩa vụ của người chỉ tên | FR-F05-27 |

### 5.3 Ví dụ

**Tạo khoản** — `PUT /v1/trips/{tripId}/expenses/3f1c…`

```json
{
  "name": "Lẩu",
  "category": "an-uong",
  "amount_minor": 600000,
  "currency": "VND",
  "payer_member_id": "m-an",
  "split_kind": "EQUAL_ALL",
  "shares": [
    { "member_id": "m-an", "weight": 1 },
    { "member_id": "m-nam", "weight": 1 },
    { "member_id": "m-linh", "weight": 1 },
    { "member_id": "m-minh", "weight": 1 }
  ],
  "spent_at": "2026-11-14T12:30:00Z"
}
```

Trả `201` lần đầu, `200` với cùng nội dung khi gửi lại. Trả `409 TRIP_NOT_OPEN`
nếu trip đã sang kiểm tra; ứng dụng chuyển khoản thành bản nháp (FR-F05-30e).

**Kết toán** — `GET /v1/trips/{tripId}/settlement`, với ví dụ ở trang 35 của mockup:

```json
{
  "trip_status": "LOCKED",
  "currency": "VND",
  "total_minor": 4800000,
  "members": [
    { "member_id": "m-nam",  "paid_minor": 2400000, "share_minor": 1200000, "net_minor": 1200000 },
    { "member_id": "m-an",   "paid_minor": 1600000, "share_minor": 1200000, "net_minor": 400000 },
    { "member_id": "m-linh", "paid_minor": 800000,  "share_minor": 1200000, "net_minor": -400000 },
    { "member_id": "m-minh", "paid_minor": 0,       "share_minor": 1200000, "net_minor": -1200000 }
  ],
  "rounding_remainder_minor": 0,
  "transfers": [
    { "debt_id": "d-1", "from": "m-minh", "to": "m-nam", "amount_minor": 1200000, "status": "PENDING" },
    { "debt_id": "d-2", "from": "m-linh", "to": "m-an",  "amount_minor": 400000,  "status": "PENDING" }
  ],
  "unresolved_reports": []
}
```

**Xác nhận đã nhận** — `POST /v1/debts/d-1/confirm`

```json
{ "repayment_id": "9b2e…", "amount_minor": 1200000 }
```

```json
{
  "debt_id": "d-1",
  "status": "PAID",
  "paid_minor": 1200000,
  "confirmation": { "by_member_id": "m-nam", "by_proxy": false, "self_confirmed": false },
  "trip_status": "LOCKED"
}
```

---

## 6. Thuật toán

### 6.1 Phần chia chính xác và làm tròn (FR-F05-25, BR-15)

Phần chia không được làm tròn ở từng khoản. Kết toán tính trên phân số chính
xác, dùng số nguyên lớn, rồi làm tròn một lần.

```text
hàm tính_phần_chia(trip):
    chính_xác = bảng {thành viên → phân số 0}
    với mỗi khoản e chưa xoá của trip:
        nếu e.split_kind = EXACT:
            với mỗi s trong e.shares:
                chính_xác[s.member] += s.exact_minor
        ngược lại:                                  # EQUAL_ALL, EQUAL_SUBSET
            W = tổng s.weight của e.shares
            với mỗi s trong e.shares:
                chính_xác[s.member] += phân_số(e.amount_minor × s.weight, W)

    tổng_chi = tổng e.amount_minor
    làm_tròn = bảng rỗng
    với mỗi thành viên m khác chủ trip:
        làm_tròn[m] = phần_nguyên_dưới(chính_xác[m])
    làm_tròn[chủ_trip] = tổng_chi − tổng làm_tròn[m] với m khác chủ trip
    trả về làm_tròn
```

Tính chất phải kiểm bằng kiểm thử:

- Tổng `làm_tròn` bằng `tổng_chi` (BR-02 sau làm tròn).
- `làm_tròn[chủ_trip] − chính_xác[chủ_trip]` không âm và nhỏ hơn số thành viên (FR-F05-25d).
- Chủ trip không có phần chia nào vẫn có thể chịu vài đồng dư; đây là hệ quả đã chấp nhận của FR-F05-25c.

Kiểm chứng với AC-F05-12 và AC-F05-13 (A là chủ trip):

| Khoản | A chính xác | B chính xác | C chính xác | A | B | C |
|---|---|---|---|---|---|---|
| 100.000 chia 3 | 33.333⅓ | 33.333⅓ | 33.333⅓ | 33.334 | 33.333 | 33.333 |
| Thêm 50.000 chia 3 | 50.000 | 50.000 | 50.000 | 50.000 | 50.000 | 50.000 |

### 6.2 Số dư ròng và danh sách chuyển (FR-F05-13, BR-04, BR-05)

```text
hàm kết_toán(trip):
    phần_chia = tính_phần_chia(trip)
    đã_trả[m] = tổng amount_minor các khoản m là người trả
    ròng[m]   = đã_trả[m] − phần_chia[m]            # tổng mọi ròng = 0

    nợ   = danh sách (m, −ròng[m]) với ròng[m] < 0
    được = danh sách (m,  ròng[m]) với ròng[m] > 0
    chuyển = []
    trong khi nợ không rỗng:
        a = phần tử có số tiền lớn nhất trong nợ
        b = phần tử có số tiền lớn nhất trong được
        x = nhỏ_hơn(a.tiền, b.tiền)
        thêm (a.m → b.m, x) vào chuyển
        a.tiền −= x;  b.tiền −= x
        bỏ khỏi danh sách phần tử nào có tiền = 0
    trả về chuyển
```

Mỗi vòng lặp loại ít nhất một người, nên có không quá n − 1 khoản chuyển. Khi
hai người có cùng số tiền, chọn theo mã thành viên để kết quả lặp lại được.

Kiểm chứng với ví dụ trong `plan.md` (số dư ròng A +100, B −100, C −100, D −400,
E +600, F −100):

| Bước | Chuyển | Còn lại |
|---|---|---|
| 1 | D → E 400 | E +200 |
| 2 | B → E 100 | E +100 |
| 3 | C → E 100 | E 0 |
| 4 | F → A 100 | A 0 |

Bốn khoản chuyển, ít hơn sáu khoản ghi tay trong `plan.md`, và đúng số dư.

### 6.3 Ai được xác nhận một khoản nợ (FR-F05-22, FR-F05-28)

```text
hàm phân_loại_xác_nhận(debt, actor):
    nếu debt.to có app:
        nếu actor = debt.to:        trả về THƯỜNG
        ngược lại:                  từ chối FORBIDDEN
    # người nhận là người chỉ tên
    nếu actor ≠ debt.from:          trả về LÀM_THAY          # by_proxy
    khác = các thành viên có app của trip, trừ debt.from
    nếu khác rỗng:                  trả về TỰ_XÁC_NHẬN       # self_confirmed
    ngược lại:                      từ chối PROXY_NOT_ALLOWED
```

Mọi thành viên có app khác người trả đều làm thay được; giao diện đưa chủ trip
lên đầu làm lựa chọn mặc định (FR-F05-28a).

Trường hợp người nhận có app nhưng im lặng (FR-F05-22g): nếu khoản nợ ở
`REPORTED` và lần báo trả gần nhất đã quá 7 ngày, nhánh đầu của hàm trên không
từ chối nữa mà xét như người nhận là người chỉ tên, tức trả về `LÀM_THAY` cho
`actor ≠ debt.from`. Người trả không bao giờ tự xác nhận được trong trường hợp
này: người nhận có app, nên luôn tồn tại ít nhất một người khác để xác nhận.

### 6.4 Gộp sửa theo trường (FR-F05-32b)

Máy chủ xử lý các lệnh `PATCH` của một khoản lần lượt, trong một giao dịch có
khoá dòng:

1. Với mỗi trường trong lệnh, so giá trị mới với giá trị đang lưu.
2. Trường nào khác thì ghi một dòng `expense_history` (giá trị cũ, mới, người sửa, `server_seq`) rồi cập nhật.
3. Tăng `version` của khoản; ghi `change_log`.
4. Nếu sau khi sửa tổng phần chia khác tổng khoản, huỷ cả lệnh và trả `SHARES_MISMATCH`.

Hai người sửa hai trường khác nhau thì cả hai được giữ. Hai người sửa cùng một
trường thì lệnh tới sau thắng; giá trị bị thay còn trong lịch sử. Đồng hồ của
máy người dùng không tham gia vào thứ tự.

---

## 7. Bảo mật và riêng tư

### 7.1 Xác thực

```mermaid
sequenceDiagram
  actor U as Người dùng
  participant APP as Ứng dụng
  participant AP as Apple
  participant API as Máy chủ Dán

  U->>APP: Tạo trip hoặc mở link mời
  APP-->>U: Màn giải thích dữ liệu nhóm lưu ở máy chủ
  U->>APP: Đồng ý, chọn đăng nhập
  APP->>AP: Yêu cầu đăng nhập
  AP-->>APP: Mã định danh có chữ ký
  APP->>API: POST /auth/apple kèm mã
  API->>AP: Lấy khoá công khai, kiểm chữ ký và hạn
  API->>API: Tìm hoặc tạo người dùng theo apple_subject
  API-->>APP: Mã phiên ngắn hạn và mã làm mới
  opt Người dùng mới
    APP-->>U: Hỏi tên hiển thị
    U->>APP: Nhập tên
    APP->>API: PATCH /me
  end
  APP->>API: Tiếp tục lệnh ban đầu
```

Mã phiên sống ngắn; mã làm mới chỉ lưu dạng băm ở máy chủ và nằm trong Keychain
ở máy. Xoá tài khoản thì huỷ mọi phiên và thu hồi liên kết với Apple (ID-09).

### 7.2 Ma trận phân quyền

| Hành động | Chủ trip | Thành viên có app | Người chỉ tên |
|---|---|---|---|
| Xem trip, khoản, số dư | Có | Có | Chỉ nghĩa vụ của mình, qua link web |
| Thêm khoản khi `OPEN` | Có | Có | Không |
| Sửa, xoá khoản khi `OPEN` | Mọi khoản | Khoản mình tạo | Không |
| Thêm người chỉ tên, tạo lời mời | Có | Không | Không |
| Gửi kiểm tra, xử lý báo thiếu, khoá ở vòng 3 | Có | Không | Không |
| Báo thiếu khi `IN_REVIEW` | Có | Có | Không |
| Báo đã chuyển | Khoản mình nợ | Khoản mình nợ | Không |
| Xác nhận đã nhận | Khoản mình được nhận; làm thay theo mục 6.3 | Khoản mình được nhận; làm thay theo mục 6.3 | Không |
| Xem tài khoản nhận tiền của người khác | Chỉ khi đang nợ người đó | Chỉ khi đang nợ người đó | Chỉ của người mình nợ, qua link web |
| Nhập tài khoản thay người chỉ tên | Có | Không | Không |
| Xoá trip | Có | Không | Không |

Người không phải thành viên nhận `404`, không phải `403`, để không lộ là trip có
tồn tại.

### 7.3 Link web và mã mời

| Thứ | Thiết kế | Yêu cầu |
|---|---|---|
| Mã trong link web | 32 byte ngẫu nhiên, viết dạng base64url; máy chủ chỉ lưu bản băm SHA-256 | FR-F05-27g |
| Hạn link web | 30 ngày sau khi trip `SETTLED`; tạo lại thì bản băm cũ bị xoá | FR-F05-27e |
| Tiêu đề phản hồi của trang | `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex, nofollow`, `Cache-Control: no-store`, `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; img-src data:` | FR-F05-27f, 27h |
| Thẻ xem trước | Chỉ có tên chung "Dán"; không có số tiền, tên người, tên trip | FR-F05-27h |
| Nội dung trang | Khoản phải trả hoặc được nhận của đúng người đó; VietQR vẽ bằng SVG trong trang; khoản `PAID` chỉ hiện trạng thái | FR-F05-27b, 27d |
| Mã mời | 6 ký tự từ bảng 31 ký tự dễ đọc (bỏ `0 O 1 I L`); hết hạn cùng lời mời | FR-F05-33 |
| Giới hạn tần suất | Link web sai: theo địa chỉ nguồn. Mã mời sai: theo tài khoản, khoá tạm sau 5 lần sai | FR-F05-27i, 33d |

Mã mời 6 ký tự có khoảng 887 triệu khả năng. Nó chỉ an toàn khi đi cùng giới hạn
số lần thử và yêu cầu đăng nhập trước khi nhập.

### 7.4 Dữ liệu nhạy cảm

| Dữ liệu | Bảo vệ | Yêu cầu |
|---|---|---|
| Số tài khoản ngân hàng | Mã hoá mức trường; khoá ở kho khoá riêng; chỉ giải mã khi trả về cho người đang nợ | PV-04, FR-F05-26d |
| Mã làm mới phiên, mã link web, mã lời mời | Chỉ lưu bản băm | FR-F05-27g |
| Nhật ký máy chủ | Không ghi số tài khoản, mã phiên, mã link, tên khoản chi | PV-09 |
| Bản sao lưu | Mã hoá; giữ tối đa 30 ngày | PV-05, NFR-REL-05 |
| Số liệu sử dụng | Chỉ tên sự kiện và thời lượng; không có nội dung trip | PV-09, chờ OI-46 |

Xoá tài khoản (`DELETE /me`) trong một giao dịch: xoá `payout_accounts`,
`devices`, `sessions`; đặt `trip_members.user_id` về trống và giữ `display_name`
(PV-06, chờ OI-45); đặt `users.deleted_at`; sau đó gọi Apple để thu hồi.

---

## 8. Đồng bộ và hoạt động khi mất mạng

```mermaid
sequenceDiagram
  actor A as Thành viên A
  participant PA as Máy của A
  participant API as Máy chủ
  participant PB as Máy của B

  Note over PA: Không có mạng
  A->>PA: Lưu khoản mới
  PA->>PA: Tạo mã khoản, ghi outbox, nhãn Chờ đồng bộ
  Note over PA: Có mạng lại
  PA->>API: PUT expenses/{id}
  alt Trip còn OPEN
    API->>API: Lưu, ghi change_log seq = 812
    API-->>PA: 201
    PA->>PA: Xoá khỏi outbox, bỏ nhãn
    API-->>PB: Sự kiện: trip có thay đổi tới seq 812
    PB->>API: GET changes?since=811
    API-->>PB: Khoản mới
  else Trip đã IN_REVIEW
    API-->>PA: 409 TRIP_NOT_OPEN
    PA->>PA: Chuyển sang drafts
    PA-->>A: Gợi ý báo thiếu, điền sẵn
  end
  opt Mất phản hồi, máy A gửi lại
    PA->>API: PUT expenses/{id} cùng mã
    API-->>PA: 200, không tạo khoản mới
  end
```

Quy tắc:

- Chỉ lệnh tạo khoản vào `outbox`. Mọi lệnh khác cần mạng và báo rõ khi không có (FR-F05-30d).
- `outbox` gửi theo thứ tự tạo, thử lại với khoảng chờ tăng dần.
- Luồng sự kiện chỉ báo "trip X đã tới `seq` N"; dữ liệu luôn lấy qua `changes`, nên mất sự kiện không làm mất dữ liệu.
- Khi ứng dụng trở lại màn hình, luôn gọi `changes` trước khi hiển thị số dư.
- Thông báo đẩy mang mã trip và loại sự kiện, không mang số tiền hay tên người, vì nội dung thông báo hiện trên màn hình khoá.

---

## 9. Tác vụ hẹn giờ

Mỗi tác vụ chạy mỗi phút, lấy việc bằng khoá dòng để hai tiến trình không làm
trùng, và chạy lại không gây tác dụng hai lần (AD-11).

| Tác vụ | Điều kiện chọn | Việc làm | Yêu cầu |
|---|---|---|---|
| Khoá trip hết hạn | `status = IN_REVIEW`, `review_deadline ≤ now`, không có báo thiếu `PENDING` ở vòng hiện tại | `LOCKED`, chạy kết toán, tạo khoản nợ, báo thành viên | FR-F05-12, 24d |
| Mở lại trip có báo thiếu | `status = IN_REVIEW`, `review_deadline ≤ now`, có báo thiếu `PENDING`, `review_round < 3` | `OPEN`, báo chủ trip | FR-F05-24c |
| Chờ chủ trip ở vòng 3 | `status = IN_REVIEW`, `review_deadline ≤ now`, có báo thiếu `PENDING`, `review_round = 3` | Không đổi trạng thái; nhắc chủ trip mỗi ngày một lần | FR-F05-24g |
| Nhắc nợ | Khoản nợ chưa `PAID`, `auto_remind`, `reminders_sent < 3`, lần nhắc gần nhất hoặc lúc tạo cách ít nhất 3 ngày, người trả có app | Gửi thông báo, tăng `reminders_sent` | FR-F05-17, 28e |
| Nhắc xác nhận | Khoản nợ `REPORTED`, lần báo trả gần nhất quá 3 ngày, người nhận có app | Nhắc người nhận | FR-F05-22g |
| Mở quyền xác nhận thay | Khoản nợ `REPORTED`, lần báo trả gần nhất quá 7 ngày | Báo các thành viên có app khác người trả là họ xác nhận thay được | FR-F05-22g |
| Hết hạn lời mời | `ACTIVE`, `expires_at ≤ now` | `EXPIRED` | FR-F05-02, 33c |
| Hết hạn link web | `web_token_expires_at ≤ now` | Xoá bản băm | FR-F05-27e |
| Dọn khoá chống trùng | Quá 24 giờ | Xoá | — |

Giờ dùng cho mọi mốc là giờ máy chủ (NFR-REL-04).

---

## 10. Màn hình của bản đầu

```mermaid
flowchart LR
  LAUNCH(["Mở app"]) --> HOME["Chuyến đi:<br/>trip của tôi, mục Nợ"]
  HOME --> NEWTRIP["Tạo trip"]
  HOME --> JOIN["Nhập mã mời"]
  HOME --> TRIP["Bảng trip:<br/>khoản, số dư, thành viên"]
  HOME --> DEBTS["Nợ:<br/>người khác nợ bạn,<br/>bạn nợ người khác"]
  HOME --> ME["Tôi:<br/>tên, tài khoản nhận tiền,<br/>xoá tài khoản"]
  NEWTRIP --> SIGNIN{"Đã đăng nhập?"}
  JOIN --> SIGNIN
  SIGNIN -- "Chưa" --> NOTICE["Giải thích dữ liệu nhóm"] --> APPLE["Đăng nhập"]
  APPLE --> TRIP
  SIGNIN -- "Rồi" --> TRIP
  TRIP --> COMPOSER["Composer:<br/>nhập chữ, xem trước"]
  COMPOSER --> SPLIT["Người trả và cách chia"]
  SPLIT --> TRIP
  TRIP --> MEMBERS["Thành viên:<br/>mời, thêm tên, link web"]
  TRIP --> EXPENSE["Chi tiết khoản,<br/>lịch sử"]
  TRIP --> CLOSE["Chốt trip"]
  CLOSE --> REVIEW["Đang kiểm tra:<br/>chỉ xem, báo thiếu"]
  REVIEW --> REPORTS["Báo thiếu:<br/>bổ sung hoặc từ chối"]
  REPORTS --> TRIP
  REVIEW --> SETTLE["Kết toán:<br/>số dư ròng, danh sách chuyển"]
  SETTLE --> DEBT["Khoản chuyển:<br/>VietQR, báo trả, xác nhận"]
  DEBTS --> DEBT
  HOME --> ONEOFF["Chia một khoản"]
  ONEOFF --> SIGNIN
```

| Màn hình | Trang PDF gần nhất | Khác với mockup |
|---|---|---|
| Chuyến đi | Chưa có trong mockup (OI-29) | Màn cấp cao nhất phải thiết kế mới |
| Tạo trip | 30 | Bỏ tiền tệ ngoài VND ở bản đầu nếu chưa làm mức Could |
| Thành viên | 31 | Thêm mã mời 6 ký tự; thêm gắn người chỉ tên |
| Composer, cách chia | 14, 32 | Chỉ nhập chữ; không có chia theo món |
| Bảng trip | 34 | Thêm nhãn Chờ đồng bộ |
| Chốt trip | 35 | Thêm số vòng kiểm tra |
| Đang kiểm tra, báo thiếu | Chưa có trong mockup | Phải thiết kế mới (FR-F05-23, 24) |
| Kết toán, khoản chuyển | 5, 35, 36 | Thêm trạng thái **Đã báo trả**, nhãn xác nhận thay và tự xác nhận |
| Nợ | 36 | — |
| Chia một khoản | 38 | — |
| Tôi | Chưa có trong mockup (OI-29) | Phải thiết kế mới |
| Trang web nghĩa vụ | 31 chỉ nhắc tới | Phải thiết kế mới |

Sáu màn hình của bản đầu chưa có trong mockup. Đây là việc của thiết kế giao
diện trước khi lập trình.

---

## 11. Truy vết yêu cầu → thiết kế

| Yêu cầu | Thành phần | API | Bảng |
|---|---|---|---|
| FR-F02-01 tới 05, 08 | Giao diện, Bộ phân tích câu | `PUT expenses` | `expenses` |
| FR-F02-09b | Giao diện | `DELETE expenses` | `expenses.deleted_at` |
| FR-F05-01 | Trip và thành viên | `POST /trips` | `trips`, `trip_members` |
| FR-F05-02, 33 | Trip và thành viên | `POST invitations`, `POST /invitations/accept` | `invitations` |
| FR-F05-03, 04, 27 | Trang web nghĩa vụ | `POST web-link`, `GET /s/{token}` | `trip_members.web_token_hash` |
| FR-F05-06 tới 09 | Khoản chi và lịch sử | `PUT expenses` | `expenses`, `expense_shares` |
| FR-F05-10 | Trip và thành viên | `GET /trips/{id}` | — |
| FR-F05-11, 12, 23 | Kiểm tra và khoá, Tác vụ hẹn giờ | `POST review` | `trips.status`, `review_deadline` |
| FR-F05-24 | Kiểm tra và khoá | `missing-reports`, `resolve`, `force-lock` | `missing_reports`, `trips.review_round` |
| FR-F05-13, 25 | Kết toán | `GET settlement` | `debts`, `trip_members.rounded_share_minor` |
| FR-F05-14, 26 | Trả nợ | `GET /debts/{id}`, `PUT payout-account` | `payout_accounts` |
| FR-F05-15, 20 | Trả nợ | — | Không có bảng chi tiêu nào bị ghi khi trả nợ |
| FR-F05-16 | Trả nợ | `GET /debts` | `debts` |
| FR-F05-17, 28e | Thông báo, Tác vụ hẹn giờ | `PATCH reminders` | `debts.reminders_sent` |
| FR-F05-19 | Trip và thành viên | `POST /trips` với `kind: SINGLE` | `trips.kind` |
| FR-F05-22, 28 | Trả nợ | `report-paid`, `confirm` | `repayments` |
| FR-F05-29 | Xác thực | `POST /auth/apple` | `users`, `sessions` |
| FR-F05-30 | Kho cục bộ, Bộ đồng bộ | `PUT expenses`, `GET changes` | `outbox`, `change_log` |
| FR-F05-31 | Trip và thành viên | `POST invitations` có `for_member_id` | `invitations.for_member_id` |
| FR-F05-32 | Khoản chi và lịch sử | `PATCH expenses`, `GET history` | `expense_history` |
| NFR-PERF-02 | Kho cục bộ | — | `cached_*` |
| NFR-PERF-03 | Luồng sự kiện | `GET stream` | `change_log` |
| NFR-REL-04 | Tác vụ hẹn giờ | — | — |
| NFR-REL-06 | Lớp API | `PUT` theo mã, `Idempotency-Key` | — |
| PV-04, PV-05 | Trả nợ, Kho khoá | `DELETE /me/payout-account` | `payout_accounts.account_number_enc` |
| ID-09, PV-06 | Xác thực | `DELETE /me` | `users.deleted_at`, `trip_members.user_id` |

Yêu cầu Could và Won't của bản đầu (ngân sách trip, tiền tệ ngoài VND, chia theo
món, Live Activity, recap) không có thiết kế ở đây. `trips.budget_minor` và
`trips.currency` có sẵn cột để không phải đổi lược đồ khi làm mức Could.

---

## 12. Vấn đề thiết kế còn mở và rủi ro

### 12.1 Vấn đề còn mở

| Mã | Vấn đề | Đề xuất | Ai quyết |
|---|---|---|---|
| D-OI-01 | **Đã chốt, vào SRS 0.8 (FR-F05-24g).** Ở vòng 3 có báo thiếu hợp lý: trip chỉ xem nên chủ trip không bổ sung được, mà mở lại thì thành vòng 4 | Cho chủ trip bổ sung khoản ngay trong vòng 3 rồi khoá, không mở vòng mới | PO đã duyệt |
| D-OI-02 | **Đã chốt, vào SRS 0.8 (mục 2.8, AC-F05-34).** Bản đầu không có Sổ, nên khoản cá nhân thuần không có chỗ xem | Bản đầu không cho ghi khoản ngoài trip; hoãn vế đó của AC-F05-19 | PO đã duyệt |
| D-OI-03 | Sửa và xoá khoản khi mất mạng không được hỗ trợ (AD-13) | Giữ như vậy ở bản đầu | PO + Kỹ thuật |
| D-OI-04 | **Đã chốt, vào SRS 0.8 (FR-F05-22f, 22g).** Khoản nợ `REPORTED` mà người nhận im lặng thì kẹt mãi | Nhắc người nhận sau 3 ngày; sau 7 ngày thành viên có app khác người trả xác nhận thay được; người nhận báo "chưa nhận được" thì về `PENDING` | PO đã duyệt |
| D-OI-05 | **Đã chốt, vào SRS 0.8 (FR-F05-24c).** Một báo thiếu đầu tiên là trip mở lại ngay, cắt ngang việc kiểm tra của người khác | Giữ `IN_REVIEW` tới hết 24 giờ để gom mọi báo thiếu, rồi mới mở lại; chủ trip mở lại sớm được | PO đã duyệt |
| D-OI-06 | Hoàn tác (FR-F02-09b) chưa có thời hạn (OI-08) | Hoàn tác là xoá khoản, cho phép khi trip còn `OPEN` | PO |
| D-OI-07 | Nơi đặt máy chủ và việc giữ tên người đã xoá tài khoản | Chờ OI-45 | Pháp lý |
| D-OI-08 | Trip `SINGLE` có cần 24 giờ kiểm tra không | Không; khoá ngay khi tạo (AD-08) | PO |
| D-OI-09 | Thành viên có app rời trip giữa chừng | Không cho rời khi đã có khoản liên quan; chờ OI-14 | PO |

### 12.2 Rủi ro kỹ thuật

| Rủi ro | Khả năng | Hệ quả | Giảm thiểu |
|---|---|---|---|
| Sai một đồng trong kết toán | Thấp | Mất lòng tin vào sản phẩm chia tiền | Kiểm thử theo tính chất cho mục 6.1 và 6.2: tổng phần chia bằng tổng chi, tổng số dư ròng bằng 0, với dữ liệu ngẫu nhiên |
| Link web lọt ra ngoài | Trung bình | Lộ số tài khoản của người nhận | Mục 7.3; chủ trip thu hồi được; khoản `PAID` thôi hiện tài khoản |
| Nhập sai số tài khoản | Trung bình | Tiền chuyển nhầm người, Dán không can thiệp được | Bước xem lại khi nhập; nhắc đối chiếu tên trong ứng dụng ngân hàng (FR-F05-26e) |
| Thông báo đẩy tới chậm hoặc không tới | Cao | Người dùng không biết có việc cần làm | Không dựa vào thông báo cho tính đúng; có nhắc trong ứng dụng; kéo dữ liệu khi mở |
| Tác vụ khoá chạy trùng | Thấp | Tạo hai bộ khoản nợ | Khoá dòng trip; kết toán chỉ chạy khi chuyển `IN_REVIEW → LOCKED` trong cùng giao dịch |
| Chỉ có Sign in with Apple | Chắc chắn | Khó mở sang nền tảng khác | Đã ghi ở ID-10; `users.apple_subject` tách riêng để thêm phương thức khác sau |
| Sáu màn hình chưa có thiết kế | Chắc chắn | Lập trình chờ thiết kế | Thiết kế các màn ở mục 10 trước cổng 1 |

### 12.3 Việc tiếp theo

1. PO quyết D-OI-03, 06, 08, 09.
2. Thiết kế giao diện cho sáu màn chưa có trong mockup.
3. Đội kỹ thuật duyệt hoặc đổi các quyết định ở mục 3.1.
4. Dựng thử đồng bộ trip và trang web để đo NFR-PERF-01 tới 04 (cổng 1 của SRS).
