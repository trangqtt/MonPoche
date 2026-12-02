# Dán web app — Lát 0 (Nền): kế hoạch triển khai

> Cập nhật 2026-12-02: Kế hoạch web này là tài liệu lịch sử. Khung mã mới dùng
> Bun workspaces, NestJS trong `backend/` và Expo React Native trong `frontend/`
> theo yêu cầu mới. Lần khởi tạo này không thực hiện toàn bộ lát 0 bên dưới.
> Xem README ở gốc để biết lệnh chạy và phạm vi đã dựng.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng nền của web app Dán bản đầu: kho mã ba gói chạy được, toàn bộ công thức tiền và bộ phân tích câu trong `packages/core`, hợp đồng OpenAPI đầy đủ, lược đồ PostgreSQL, và sáu màn thiết kế còn thiếu.

**Architecture:** Một kho mã pnpm gồm `packages/core` (mã thuần, nơi duy nhất chứa công thức tiền), `apps/server` (Fastify + PostgreSQL) và `apps/web` (React + Vite). Hợp đồng API là một file OpenAPI; kiểu dữ liệu của máy chủ và web sinh ra từ file đó. Lát 0 chưa có chức năng người dùng nào; nó tạo ra những thứ mà lát 1 tới 7 dựa vào.

**Tech Stack:** TypeScript, Node 22, pnpm 8.8, Vitest, fast-check, Fastify, `pg`, PostgreSQL 16 (Docker), React, Vite, openapi-typescript.

**Spec:** `docs/superpowers/specs/2026-11-17-dan-webapp-design.md`. Tài liệu gốc mà spec dẫn tới: `docs/SRS.md` (0.8), `docs/SAD.md` (0.2).

## Lộ trình

Spec chia việc thành 8 lát (mục 6.2). Mỗi lát một kế hoạch riêng, viết ngay trước khi làm lát đó, vì kế hoạch của lát sau phụ thuộc hợp đồng API và mã của lát trước.

| Lát | Kế hoạch | Trạng thái |
|---|---|---|
| 0. Nền | file này | sắp làm |
| 1. Vào app và lập trip | viết sau lát 0 | — |
| 2. Ghi và chia khoản | viết sau lát 1 | — |
| 3. Kiểm tra và khoá | viết sau lát 2 | — |
| 4. Kết toán và trả nợ (gồm VietQR, danh sách ngân hàng) | viết sau lát 3 | — |
| 5. Người chỉ tên và chia lẻ | viết sau lát 4 | — |
| 6. Mất mạng | viết sau lát 5 | — |
| 7. Hoàn thiện | viết sau lát 6 | — |

## Đội

Mỗi nhiệm vụ có một vai (spec mục 6.1). Mỗi lần giao việc là một agent mới đóng vai đó. Reviewer là agent đọc lại sau mỗi nhiệm vụ; Reviewer không sửa mã.

| Vai | Nhiệm vụ ở lát 0 | Được ghi vào |
|---|---|---|
| Backend Dev | 1, 2, 3, 4, 5 | gốc kho (chỉ nhiệm vụ 1), `packages/core/`, `apps/server/`, `apps/web/` (chỉ khung ở nhiệm vụ 1), `tools/` |
| Architect | 6, 7 | `docs/api/`, `apps/server/migrations/` |
| UI Designer | 8 | `docs/design/` |

Sau nhiệm vụ 1, ba vai ghi vào ba vùng thư mục tách rời. Không nhiệm vụ nào sau nhiệm vụ 1 được sửa `package.json` ở gốc, `pnpm-lock.yaml` hay file ngoài mục **Files** của nó; cần thì báo Tech Lead.

## Global Constraints

- Node 22. Node mặc định của máy là 12 và không dùng được: **mọi lệnh `node`, `pnpm`, `npx` phải chạy sau `source ~/.nvm/nvm.sh && nvm use`**. pnpm là bản 8.8.0.
- Cổng: PostgreSQL `5434`, API `8787`, web `5180`. Mọi cổng chỉ nghe trên `127.0.0.1`. Cổng `5432` và `5173` thuộc dự án khác, không đụng tới; không dừng hay sửa container `mirror-dev-db`, `mirror-dev-mail`.
- Tiền là số nguyên theo đơn vị nhỏ nhất (`amount_minor`), kiểu `bigint` trong mã. **Không có số thực dấu phẩy động ở bất kỳ đâu trên đường tính tiền** (BR-01, AD-06). Cột `bigint` không đi qua kiểu `number` trong phép tính. JSON chỉ nhận số nguyên an toàn.
- `packages/core` là nơi duy nhất chứa công thức tiền; không phụ thuộc mạng, DB, DOM hay Node API.
- Phần chia không làm tròn ở từng khoản; làm tròn xuống một lần khi kết toán; chủ trip chịu phần dư (FR-F05-25, BR-15).
- Máy chủ đọc giờ qua lớp đồng hồ (lát 1). Vì vậy **không cột thời gian nào có `DEFAULT now()`**; máy chủ luôn truyền giờ vào.
- Đăng nhập thử tắt mặc định: thiếu biến `AUTH_MODE` nghĩa là `off`.
- Prototype hiện có (`index.html`, `app.js`, `styles.css`, `tests/`) và các file `.md`, `.pdf` ở gốc: không sửa, không xoá, không di chuyển.
- Không dựng sẵn thứ thuộc flow khác hay lát khác. Không dùng thư viện giao diện; CSS thuần.
- Giao diện và câu chữ hiển thị bằng tiếng Việt; tiền hiện dạng `35.000đ`. Tên biến, hàm, bảng, cột, đường dẫn API bằng tiếng Anh. JSON của API dùng `snake_case`.
- Không dùng cụm "không rời máy" cho dữ liệu nhóm (PV-02).
- Kiểm thử viết trước, mã sau. Mỗi nhiệm vụ kết thúc bằng commit; thông điệp theo Conventional Commits và kết thúc bằng dòng `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`. Chỉ `git add` các đường dẫn thuộc nhiệm vụ của mình; không `git add -A`. Không đẩy đi đâu.
- Yêu cầu mạng (cài gói) không mang thông tin của người dùng hay dự án.

## Review Focus

Năm loại đầu vào spec ngầm đòi mà dễ bị bỏ sót. Mỗi dòng có kiểm thử ở nhiệm vụ được ghi.

1. Câu nhập rỗng, toàn khoảng trắng, hoặc chuỗi bất kỳ: bộ phân tích câu trả bản nháp có vấn đề, không ném lỗi (nhiệm vụ 5).
2. Tên thành viên trùng nhau khi bỏ dấu (`An`, `Ân`) hoặc là một phần của tên khoản (`ăn sáng`): không gán nhầm người trả (nhiệm vụ 5).
3. Số tiền vượt số nguyên an toàn, bằng 0, âm, hoặc có quá nhiều chữ số sau `tr`: trả `null`, không ra số sai (nhiệm vụ 2).
4. Trip không có khoản nào, một thành viên, chủ trip không có phần chia, người trả không có phần chia: kết toán ra kết quả đúng, không ném lỗi (nhiệm vụ 3, 4).
5. Chạy migration hai lần liên tiếp: lần hai không làm gì và không lỗi (nhiệm vụ 1, 7).

---

## Việc Tech Lead làm trước nhiệm vụ 1

Thư mục chưa là kho git. Tech Lead (phiên chính) chạy `git init -b main`, commit hiện trạng (các file `.md`, `.pdf`, prototype, `docs/`) với thông điệp `chore: hiện trạng trước khi dựng web app`, rồi tạo nhánh `dan-webapp` để làm việc. Không nhiệm vụ nào làm trên `main`.

---

### Task 1: Khung kho mã (Backend Dev)

**Files:**
- Create: `.nvmrc`, `.gitignore`, `.env.example`, `package.json`, `pnpm-workspace.yaml`, `tsconfig.base.json`, `vitest.config.ts`, `docker-compose.yml`, `docker/initdb/01-create-test-db.sql`, `tools/gen-api.mjs`, `README.dev.md`
- Create: `packages/core/package.json`, `packages/core/tsconfig.json`, `packages/core/vitest.config.ts`, `packages/core/src/index.ts`, `packages/core/src/errors.ts`, `packages/core/src/errors.test.ts`
- Create: `apps/server/package.json`, `apps/server/tsconfig.json`, `apps/server/vitest.config.ts`, `apps/server/src/config.ts`, `apps/server/src/app.ts`, `apps/server/src/main.ts`, `apps/server/src/db/pool.ts`, `apps/server/src/db/migrate.ts`, `apps/server/src/db/migrate-cli.ts`, `apps/server/test/helpers/db.ts`, `apps/server/test/config.test.ts`, `apps/server/test/app.test.ts`, `apps/server/test/migrate.test.ts`, `apps/server/migrations/.gitkeep`
- Create: `apps/web/package.json`, `apps/web/tsconfig.json`, `apps/web/vite.config.ts`, `apps/web/vitest.config.ts`, `apps/web/index.html`, `apps/web/src/main.tsx`, `apps/web/src/App.tsx`, `apps/web/src/App.test.tsx`

**Interfaces:**
- Consumes: không.
- Produces:
  - Gói `@dan/core`, `@dan/server`, `@dan/web`; cả ba là ESM (`"type": "module"`). `@dan/core` xuất thẳng mã nguồn: `"exports": { ".": "./src/index.ts" }`. Máy chủ chạy TypeScript bằng `tsx`, không có bước build.
  - `packages/core/src/errors.ts`: `class CoreError extends Error { readonly code: string; constructor(code: string, message?: string) }`.
  - `apps/server/src/config.ts`: `loadConfig(env: Record<string, string | undefined>): Config` với `Config = { host: string; port: number; databaseUrl: string; authMode: 'off' | 'dev' }`.
  - `apps/server/src/app.ts`: `buildApp(deps: { config: Config; pool: pg.Pool }): FastifyInstance`.
  - `apps/server/src/db/migrate.ts`: `migrate(pool: pg.Pool, dir?: string): Promise<string[]>` trả tên các file vừa áp. `dir` mặc định là `apps/server/migrations`.
  - `apps/server/test/helpers/db.ts`: `resetTestDb(): Promise<pg.Pool>` xoá và tạo lại schema `public` của DB thử, chạy `migrate`, trả pool. `closeTestDb(pool): Promise<void>`.
  - Lệnh ở gốc: `pnpm db:up`, `pnpm db:migrate`, `pnpm gen:api`, `pnpm check:design`, `pnpm test`, `pnpm dev`.

Giá trị cố định:

| Thứ | Giá trị |
|---|---|
| `.nvmrc` | `22` |
| `packageManager` | `pnpm@8.8.0`; `engines.node` là `>=22` |
| Container DB | image `postgres:16-alpine`, tên dự án compose `dan`, service `db`, cổng `127.0.0.1:5434:5432`, volume `dan-pgdata`, có healthcheck `pg_isready` |
| Tài khoản DB | người dùng `dan`, mật khẩu `dan_dev_only`, DB `dan_dev`; file initdb tạo thêm `dan_test` |
| `.env.example` | `DATABASE_URL=postgres://dan:dan_dev_only@127.0.0.1:5434/dan_dev`, `TEST_DATABASE_URL=postgres://dan:dan_dev_only@127.0.0.1:5434/dan_test`, `HOST=127.0.0.1`, `PORT=8787`, `AUTH_MODE=dev` kèm chú thích rằng thiếu biến này là `off` |
| Vite | `server: { host: '127.0.0.1', port: 5180, strictPort: true }`, proxy `/v1` và `/s` tới `http://127.0.0.1:8787` |
| `.gitignore` | `node_modules/`, `dist/`, `.env`, `.superpowers/`, `apps/*/src/gen/`, `playwright-report/`, `test-results/`, `.DS_Store` |
| Phụ thuộc cài sẵn ở gốc (để nhiệm vụ sau không sửa `package.json`) | `typescript`, `vitest`, `tsx`, `openapi-typescript`, `@apidevtools/swagger-parser`, `yaml` |
| Phụ thuộc của `@dan/core` | chỉ dev: `fast-check` |
| Phụ thuộc của `@dan/server` | `fastify`, `pg`, `@dan/core` (workspace); dev: `@types/pg` |
| Phụ thuộc của `@dan/web` | `react`, `react-dom`, `@dan/core` (workspace); dev: `vite`, `@vitejs/plugin-react`, `jsdom`, `@testing-library/react` |

Script ở `package.json` gốc:

```json
{
  "db:up": "docker compose up -d --wait db",
  "db:migrate": "pnpm --filter @dan/server migrate",
  "gen:api": "node tools/gen-api.mjs",
  "check:design": "node docs/design/check-screens.mjs",
  "test": "pnpm gen:api && vitest run --passWithNoTests && pnpm -r test",
  "dev": "pnpm db:up && pnpm db:migrate && pnpm gen:api && pnpm -r --parallel dev"
}
```

`vitest.config.ts` ở gốc chỉ gồm `docs/api/**/*.test.ts`. Vitest của `@dan/server` gồm `src/**/*.test.ts`, `test/**/*.test.ts`, `migrations/**/*.test.ts`, chạy tuần tự từng file (`fileParallelism: false`) vì các file dùng chung một DB thử. Vitest của `@dan/web` dùng môi trường `jsdom`.

`tools/gen-api.mjs`: nếu `docs/api/openapi.yaml` chưa có thì in `gen:api: chưa có docs/api/openapi.yaml, bỏ qua` và thoát mã 0. Nếu có thì dùng `openapi-typescript` sinh kiểu vào `apps/server/src/gen/api.d.ts` và `apps/web/src/gen/api.d.ts`.

`migrate`: đọc các file `*.sql` trong `dir` theo thứ tự tên; mỗi file áp trong một giao dịch; ghi tên vào bảng `schema_migrations(name text primary key, applied_at timestamptz not null)`; file đã ghi thì bỏ qua. Lấy khoá `pg_advisory_lock` trong lúc chạy để hai tiến trình không áp trùng. `applied_at` do mã truyền vào, không dùng `DEFAULT now()`.

`loadConfig`: `authMode` là `'dev'` chỉ khi `AUTH_MODE === 'dev'`; mọi giá trị khác, kể cả thiếu, là `'off'`. Ném `Error` nếu `authMode === 'dev'` mà `host` khác `127.0.0.1`. Mặc định `host` là `127.0.0.1`, `port` là `8787`. Thiếu `DATABASE_URL` thì ném `Error`.

- [ ] **Step 1: Tạo khung gốc và ba gói, cài phụ thuộc**

Run: `source ~/.nvm/nvm.sh && nvm use && pnpm install`
Expected: cài xong, không lỗi; có `pnpm-lock.yaml`.

- [ ] **Step 2: Bật DB**

Run: `pnpm db:up && docker exec dan-db-1 psql -U dan -d dan_test -c 'select 1'`
Expected: in `1`. Container `mirror-dev-db` vẫn chạy như trước.

- [ ] **Step 3: Viết kiểm thử chưa qua**

```ts
// packages/core/src/errors.test.ts
it('CoreError mang mã lỗi', () => {
  const e = new CoreError('UNKNOWN_MEMBER', 'x');
  expect(e).toBeInstanceOf(Error);
  expect(e.code).toBe('UNKNOWN_MEMBER');
});

// apps/server/test/config.test.ts
const base = { DATABASE_URL: 'postgres://x' };
it('đăng nhập thử tắt mặc định', () => {
  expect(loadConfig(base).authMode).toBe('off');
  expect(loadConfig({ ...base, AUTH_MODE: 'DEV' }).authMode).toBe('off');
  expect(loadConfig({ ...base, AUTH_MODE: 'dev' }).authMode).toBe('dev');
});
it('mặc định nghe 127.0.0.1:8787', () => {
  expect(loadConfig(base)).toMatchObject({ host: '127.0.0.1', port: 8787 });
});
it('từ chối đăng nhập thử khi không nghe trên 127.0.0.1', () => {
  expect(() => loadConfig({ ...base, AUTH_MODE: 'dev', HOST: '0.0.0.0' })).toThrow();
});
it('thiếu DATABASE_URL thì lỗi', () => {
  expect(() => loadConfig({})).toThrow();
});

// apps/server/test/app.test.ts
it('GET /healthz trả 200 {status:"ok"}', async () => {
  const res = await app.inject({ method: 'GET', url: '/healthz' });
  expect(res.statusCode).toBe(200);
  expect(res.json()).toEqual({ status: 'ok' });
});

// apps/server/test/migrate.test.ts — dùng một thư mục tạm chứa 0001_a.sql, 0002_b.sql
it('áp theo thứ tự tên và ghi schema_migrations', async () => {
  expect(await migrate(pool, tmpDir)).toEqual(['0001_a.sql', '0002_b.sql']);
});
it('chạy lần hai không áp gì', async () => {
  await migrate(pool, tmpDir);
  expect(await migrate(pool, tmpDir)).toEqual([]);
});
it('file lỗi thì không ghi vào schema_migrations và không để lại bảng dở', async () => {
  // 0003_bad.sql: CREATE TABLE t3(...); rồi một câu SQL sai
  await expect(migrate(pool, tmpDirWithBad)).rejects.toThrow();
  // bảng t3 không tồn tại; schema_migrations không có '0003_bad.sql'
});

// apps/web/src/App.test.tsx
it('hiện tên Dán', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Dán' })).toBeTruthy();
});
```

- [ ] **Step 4: Chạy để thấy chưa qua**

Run: `pnpm -r test`
Expected: FAIL vì chưa có `CoreError`, `loadConfig`, `buildApp`, `migrate`, `App`.

- [ ] **Step 5: Viết mã theo mục Interfaces và bảng giá trị cố định**

- [ ] **Step 6: Chạy toàn bộ**

Run: `pnpm test && pnpm --filter @dan/web build`
Expected: mọi kiểm thử qua; `gen:api` in dòng bỏ qua; web build xong.

- [ ] **Step 7: Kiểm bằng tay máy chủ và web bật được**

Run: `cp .env.example .env && pnpm dev` (chạy nền), rồi `curl -s http://127.0.0.1:8787/healthz` và `curl -sI http://127.0.0.1:5180/`
Expected: `{"status":"ok"}` và `HTTP/1.1 200 OK`. Dừng tiến trình `pnpm dev` sau khi kiểm. Ghi trong `README.dev.md` hai lệnh: `pnpm dev`, `pnpm test`, và yêu cầu `nvm use`.

- [ ] **Step 8: Commit**

```bash
git add .nvmrc .gitignore .env.example package.json pnpm-workspace.yaml pnpm-lock.yaml tsconfig.base.json vitest.config.ts docker-compose.yml docker tools README.dev.md packages apps
git commit -m "chore: khung kho mã ba gói, DB Docker, trình chạy migration"
```

---

### Task 2: Tiền Việt — phân tích và định dạng (Backend Dev)

**Files:**
- Create: `packages/core/src/money.ts`, `packages/core/src/money.test.ts`
- Modify: `packages/core/src/index.ts` (xuất thêm)

**Interfaces:**
- Consumes: `CoreError` (nhiệm vụ 1).
- Produces:
  - `parseVnAmount(text: string): bigint | null` — phân tích **một** chuỗi số tiền. `null` nếu không phải số tiền hợp lệ.
  - `formatVnd(minor: bigint): string` — `35.000đ`; số âm dùng dấu trừ U+2212: `−400.000đ`.
  - `formatSignedVnd(minor: bigint): string` — như trên nhưng số dương có `+`; `0n` là `0đ`.
  - `toSafeMinor(value: unknown): bigint` — nhận `number` là số nguyên an toàn; còn lại ném `CoreError('NOT_SAFE_INTEGER')`.
  - `MAX_MINOR: bigint` bằng `BigInt(Number.MAX_SAFE_INTEGER)`.

Quy tắc của `parseVnAmount` (bỏ khoảng trắng đầu cuối, không phân biệt hoa thường, bỏ hậu tố `đ`, `d`, `vnd` nếu có):

| Dạng | Nghĩa |
|---|---|
| `<số>k`, `<số> nghìn`, `<số> ngàn` | nhân 1.000 |
| `<số>tr`, `<số> triệu`, `<số> trieu` | nhân 1.000.000 |
| `<nguyên>k<1 tới 3 chữ số>` | chữ số sau `k` là phần thập phân của nghìn: `35k5` là 35.500 |
| `<nguyên>tr<1 tới 6 chữ số>` | chữ số sau `tr` là phần thập phân của triệu: `4tr5` là 4.500.000, `1tr25` là 1.250.000 |
| `<số>` có dấu `.` hoặc `,` rồi tới k/tr | dấu là dấu thập phân: `1,5tr` là 1.500.000 |
| `<số>` không đơn vị, có dấu `.` hoặc `,` ngăn từng nhóm đúng ba chữ số | dấu ngăn nghìn: `35.000` là 35.000 |
| `<số>` không đơn vị, không dấu | số đồng: `35000` là 35.000 |

Kết quả phải là số nguyên đồng dương và không vượt `MAX_MINOR`; nếu không thì `null`. Phép tính dùng `bigint` hoặc xử lý chuỗi chữ số; không dùng `parseFloat` hay phép nhân số thực.

- [ ] **Step 1: Viết kiểm thử chưa qua**

```ts
it.each([
  ['35k', 35000n], ['600k', 600000n], ['35K', 35000n], ['4tr5', 4500000n],
  ['1tr25', 1250000n], ['4tr', 4000000n], ['35.000', 35000n], ['35000', 35000n],
  ['1.250.000đ', 1250000n], ['2 triệu', 2000000n], ['35 nghìn', 35000n],
  ['1,5tr', 1500000n], ['35k5', 35500n], ['35.5k', 35500n], ['500', 500n],
  ['  35k ', 35000n], ['1tr250', 1250000n], ['1tr000001', 1000001n],
])('parseVnAmount(%s)', (text, want) => expect(parseVnAmount(text)).toBe(want));

it.each(['', 'abc', '0k', '0', '-35k', '35.00', '1tr2345678',
  '99999999999999999999k', '0,0001k', 'k', '35kk'])(
  'parseVnAmount(%s) là null', (text) => expect(parseVnAmount(text)).toBeNull());

it('formatVnd', () => {
  expect(formatVnd(35000n)).toBe('35.000đ');
  expect(formatVnd(0n)).toBe('0đ');
  expect(formatVnd(1250000n)).toBe('1.250.000đ');
  expect(formatVnd(-400000n)).toBe('−400.000đ');
  expect(formatVnd(999n)).toBe('999đ');
});
it('formatSignedVnd', () => {
  expect(formatSignedVnd(1200000n)).toBe('+1.200.000đ');
  expect(formatSignedVnd(-400000n)).toBe('−400.000đ');
  expect(formatSignedVnd(0n)).toBe('0đ');
});
it('toSafeMinor', () => {
  expect(toSafeMinor(600000)).toBe(600000n);
  for (const bad of [1.5, '35', 2 ** 53, NaN, null, undefined, 35n])
    expect(() => toSafeMinor(bad)).toThrow(CoreError);
});
// Tính chất (fast-check): với mọi số nguyên n từ 1 tới MAX_SAFE_INTEGER,
// parseVnAmount(formatVnd(BigInt(n))) === BigInt(n).
// Tính chất: với mọi chuỗi bất kỳ, parseVnAmount không ném lỗi và trả null hoặc bigint > 0n.
```

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm --filter @dan/core test -- money`
Expected: FAIL, chưa có `parseVnAmount`.

- [ ] **Step 3: Viết `money.ts` theo mục Interfaces và bảng quy tắc**

- [ ] **Step 4: Chạy lại**

Run: `pnpm --filter @dan/core test -- money`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/money.ts packages/core/src/money.test.ts packages/core/src/index.ts
git commit -m "feat(core): phân tích và định dạng tiền Việt"
```

---

### Task 3: Phần chia chính xác và làm tròn (Backend Dev)

Thuật toán: `docs/SAD.md` mục 6.1. Yêu cầu: FR-F05-08, FR-F05-25, BR-01, BR-02, BR-15.

**Files:**
- Create: `packages/core/src/fraction.ts`, `packages/core/src/fraction.test.ts`, `packages/core/src/shares.ts`, `packages/core/src/shares.test.ts`
- Modify: `packages/core/src/index.ts`

**Interfaces:**
- Consumes: `CoreError`.
- Produces:

```ts
// fraction.ts — phân số nguyên, luôn ở dạng tối giản, mẫu dương
export type Fraction = { readonly num: bigint; readonly den: bigint };
export function frac(num: bigint, den: bigint): Fraction; // den === 0n → CoreError('DIVISION_BY_ZERO')
export function addFrac(a: Fraction, b: Fraction): Fraction;
export function floorFrac(a: Fraction): bigint;           // làm tròn xuống, đúng cả với số âm
export const ZERO: Fraction;

// shares.ts
export type SplitKind = 'EQUAL_ALL' | 'EQUAL_SUBSET' | 'EXACT';
export type ShareInput = { memberId: string; weight?: number; exactMinor?: bigint };
export type ExpenseInput = {
  id: string; amountMinor: bigint; payerMemberId: string;
  splitKind: SplitKind; shares: ShareInput[];
};
export type ShareIssue =
  | 'NO_SHARES' | 'DUPLICATE_MEMBER' | 'INVALID_WEIGHT'
  | 'INVALID_EXACT' | 'SHARES_MISMATCH' | 'INVALID_AMOUNT';
export function validateExpense(e: ExpenseInput): ShareIssue | null;
export function exactShares(expenses: ExpenseInput[], memberIds: string[]): Map<string, Fraction>;
export function roundedShares(expenses: ExpenseInput[], memberIds: string[], ownerId: string): Map<string, bigint>;
export function displayShares(e: ExpenseInput): Map<string, bigint>;
```

Quy tắc:

- `validateExpense`: `amountMinor <= 0n` → `INVALID_AMOUNT`; `shares` rỗng → `NO_SHARES`; trùng `memberId` → `DUPLICATE_MEMBER`. Với `EQUAL_ALL`, `EQUAL_SUBSET`: mỗi `weight` phải là số nguyên dương (`Number.isInteger`, `>= 1`), nếu không → `INVALID_WEIGHT`. Với `EXACT`: mỗi `exactMinor` phải `>= 0n`, nếu không → `INVALID_EXACT`; tổng `exactMinor` khác `amountMinor` → `SHARES_MISMATCH`. Kiểm theo đúng thứ tự vừa nêu.
- `exactShares`, `roundedShares`: ném `CoreError(<ShareIssue>)` nếu một khoản không hợp lệ; ném `CoreError('UNKNOWN_MEMBER')` nếu người trả, người chịu hoặc `ownerId` không có trong `memberIds`. Kết quả có đủ mọi `memberIds`, người không có phần là 0.
- `roundedShares`: mọi thành viên khác chủ trip là `floorFrac(chính xác)`; chủ trip là tổng chi trừ tổng phần của những người khác.
- `displayShares`: phần chia của riêng một khoản, làm tròn xuống tới đồng, chỉ để hiển thị (FR-F05-25e). Không được cộng các số này lại để ra số dư.
- `weight` là `number` nguyên nhỏ; đổi sang `bigint` trước khi tính.

- [ ] **Step 1: Viết kiểm thử chưa qua**

```ts
const eq = (id: string, amount: bigint, payer: string, ids: string[]): ExpenseInput => ({
  id, amountMinor: amount, payerMemberId: payer, splitKind: 'EQUAL_ALL',
  shares: ids.map((memberId) => ({ memberId, weight: 1 })),
});

it('AC-F05-01: 600.000đ chia đều 4 người', () => {
  const ids = ['an', 'nam', 'linh', 'minh'];
  const r = roundedShares([eq('e1', 600000n, 'an', ids)], ids, 'nam');
  expect([...r.values()]).toEqual([150000n, 150000n, 150000n, 150000n]);
});
it('AC-F05-12: 100.000đ chia 3, chủ trip A chịu phần dư', () => {
  const r = roundedShares([eq('e1', 100000n, 'a', ['a', 'b', 'c'])], ['a', 'b', 'c'], 'a');
  expect(Object.fromEntries(r)).toEqual({ a: 33334n, b: 33333n, c: 33333n });
});
it('AC-F05-13: thêm 50.000đ chia 3 thì phần lẻ gộp hết', () => {
  const ids = ['a', 'b', 'c'];
  const r = roundedShares([eq('e1', 100000n, 'a', ids), eq('e2', 50000n, 'b', ids)], ids, 'a');
  expect(Object.fromEntries(r)).toEqual({ a: 50000n, b: 50000n, c: 50000n });
});
it('chủ trip không có phần chia vẫn chịu phần dư', () => {
  const r = roundedShares([eq('e1', 100000n, 'b', ['b', 'c', 'd'])], ['a', 'b', 'c', 'd'], 'a');
  expect(Object.fromEntries(r)).toEqual({ a: 1n, b: 33333n, c: 33333n, d: 33333n });
});
it('EXACT giữ đúng số đã nhập', () => {
  const e: ExpenseInput = { id: 'e1', amountMinor: 100000n, payerMemberId: 'a', splitKind: 'EXACT',
    shares: [{ memberId: 'a', exactMinor: 70000n }, { memberId: 'b', exactMinor: 30000n }] };
  expect(Object.fromEntries(roundedShares([e], ['a', 'b'], 'a'))).toEqual({ a: 70000n, b: 30000n });
});
it('trọng số khác nhau', () => {
  const e: ExpenseInput = { id: 'e1', amountMinor: 90000n, payerMemberId: 'a', splitKind: 'EQUAL_SUBSET',
    shares: [{ memberId: 'a', weight: 2 }, { memberId: 'b', weight: 1 }] };
  expect(Object.fromEntries(roundedShares([e], ['a', 'b'], 'a'))).toEqual({ a: 60000n, b: 30000n });
});
it('không có khoản nào', () => {
  expect(Object.fromEntries(roundedShares([], ['a', 'b'], 'a'))).toEqual({ a: 0n, b: 0n });
});
it('displayShares làm tròn xuống từng khoản', () => {
  expect(Object.fromEntries(displayShares(eq('e1', 100000n, 'a', ['a', 'b', 'c']))))
    .toEqual({ a: 33333n, b: 33333n, c: 33333n });
});
it.each([
  [{ amountMinor: 0n }, 'INVALID_AMOUNT'],
  [{ shares: [] }, 'NO_SHARES'],
  [{ shares: [{ memberId: 'a', weight: 1 }, { memberId: 'a', weight: 1 }] }, 'DUPLICATE_MEMBER'],
  [{ shares: [{ memberId: 'a', weight: 0 }] }, 'INVALID_WEIGHT'],
  [{ shares: [{ memberId: 'a', weight: 1.5 }] }, 'INVALID_WEIGHT'],
  [{ shares: [{ memberId: 'a' }] }, 'INVALID_WEIGHT'],
  [{ splitKind: 'EXACT', shares: [{ memberId: 'a', exactMinor: -1n }] }, 'INVALID_EXACT'],
  [{ splitKind: 'EXACT', shares: [{ memberId: 'a', exactMinor: 99999n }] }, 'SHARES_MISMATCH'],
])('validateExpense %#', (patch, issue) => {
  expect(validateExpense({ ...eq('e1', 100000n, 'a', ['a']), ...patch } as ExpenseInput)).toBe(issue);
});
it('người lạ thì UNKNOWN_MEMBER', () => {
  expect(() => roundedShares([eq('e1', 1000n, 'x', ['a'])], ['a'], 'a')).toThrow(/UNKNOWN_MEMBER/);
  expect(() => roundedShares([], ['a'], 'z')).toThrow(/UNKNOWN_MEMBER/);
});
// fraction.test.ts
it('phân số tối giản, cộng và làm tròn xuống', () => {
  expect(frac(2n, 4n)).toEqual({ num: 1n, den: 2n });
  expect(frac(1n, -2n)).toEqual({ num: -1n, den: 2n });
  expect(addFrac(frac(1n, 3n), frac(1n, 6n))).toEqual({ num: 1n, den: 2n });
  expect(floorFrac(frac(7n, 2n))).toBe(3n);
  expect(floorFrac(frac(-7n, 2n))).toBe(-4n);
  expect(() => frac(1n, 0n)).toThrow(/DIVISION_BY_ZERO/);
});
```

Kiểm thử theo tính chất (fast-check). Bộ sinh: 1 tới 50 thành viên; 0 tới 60 khoản; mỗi khoản có số tiền từ 1 tới 10^10, người trả bất kỳ, cách chia bất kỳ trong ba kiểu trên một tập con không rỗng (trọng số 1 tới 5; `EXACT` thì chia ngẫu nhiên sao cho tổng đúng bằng số tiền); chủ trip bất kỳ.

```ts
// P1: tổng roundedShares === tổng amountMinor.
// P2: với mọi m khác chủ trip: roundedShares[m] === floorFrac(exactShares[m]).
// P3: d = roundedShares[owner] - floorFrac(exactShares[owner]) thoả 0n <= d && d < BigInt(memberIds.length).
// P4: mọi roundedShares[m] >= 0n.
// P5: xáo thứ tự expenses và thứ tự shares trong từng khoản cho cùng kết quả.
// P6: tổng exactShares (cộng phân số) bằng đúng tổng amountMinor.
```

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm --filter @dan/core test -- fraction shares`
Expected: FAIL, chưa có `frac`, `roundedShares`.

- [ ] **Step 3: Viết `fraction.ts` và `shares.ts`**

- [ ] **Step 4: Chạy lại**

Run: `pnpm --filter @dan/core test -- fraction shares`
Expected: PASS, gồm sáu tính chất.

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/fraction.ts packages/core/src/fraction.test.ts packages/core/src/shares.ts packages/core/src/shares.test.ts packages/core/src/index.ts
git commit -m "feat(core): phần chia chính xác, làm tròn một lần khi kết toán"
```

---

### Task 4: Kết toán và quy tắc xác nhận (Backend Dev)

Thuật toán: `docs/SAD.md` mục 6.2 và 6.3. Yêu cầu: FR-F05-13, FR-F05-22, FR-F05-28, BR-04, BR-05.

**Files:**
- Create: `packages/core/src/settlement.ts`, `packages/core/src/settlement.test.ts`, `packages/core/src/confirm.ts`, `packages/core/src/confirm.test.ts`
- Modify: `packages/core/src/index.ts`

**Interfaces:**
- Consumes: `ExpenseInput`, `roundedShares`, `exactShares`, `floorFrac` (nhiệm vụ 3).
- Produces:

```ts
// settlement.ts
export type MemberBalance = { memberId: string; paidMinor: bigint; shareMinor: bigint; netMinor: bigint };
export type Transfer = { fromMemberId: string; toMemberId: string; amountMinor: bigint };
export type Settlement = {
  totalMinor: bigint;
  members: MemberBalance[];          // theo đúng thứ tự memberIds truyền vào
  roundingRemainderMinor: bigint;    // roundedShares[owner] − floorFrac(exactShares[owner])
  transfers: Transfer[];
};
export function settle(expenses: ExpenseInput[], memberIds: string[], ownerId: string): Settlement;

// confirm.ts
export type DebtStatus = 'PENDING' | 'REPORTED' | 'PARTIAL' | 'PAID';
export type ConfirmKind = 'NORMAL' | 'PROXY' | 'SELF';
export type ConfirmDenied = 'FORBIDDEN' | 'PROXY_NOT_ALLOWED';
export type ConfirmInput = {
  payerMemberId: string;     // người nợ (debt.from)
  payeeMemberId: string;     // người nhận (debt.to)
  payeeHasApp: boolean;
  actorMemberId: string;
  appMemberIds: string[];    // mọi thành viên có app của trip
  status: DebtStatus;
  lastReportedAt: Date | null;
  now: Date;
};
export const SILENT_PAYEE_MS: number;   // 7 × 24 × 60 × 60 × 1000
export function classifyConfirmation(i: ConfirmInput): { ok: true; kind: ConfirmKind } | { ok: false; reason: ConfirmDenied };
```

Quy tắc của `settle`:

- `netMinor = paidMinor − shareMinor`, với `shareMinor` lấy từ `roundedShares`. Đây cũng là "số dư tạm" khi trip còn mở: một công thức, hai nơi dùng.
- Danh sách chuyển: lặp, mỗi vòng lấy người nợ nhiều nhất và người được nhận nhiều nhất, chuyển số nhỏ hơn trong hai số. **Khi bằng nhau thì chọn `memberId` nhỏ hơn theo so sánh chuỗi** (`<`), ở cả hai danh sách. Ghi chú: bảng minh hoạ ở SAD 6.2 chọn khác ở bước 3 và 4; quy tắc chữ của SAD ("chọn theo mã thành viên") vẫn được giữ, và kiểm thử dưới đây ghim kết quả theo quy tắc này.
- Không tạo khoản chuyển 0 đồng.

Quy tắc của `classifyConfirmation` (theo đúng thứ tự):

1. `actorMemberId` không thuộc `appMemberIds` → `FORBIDDEN`.
2. Người nhận có app và người gọi chính là người nhận → `NORMAL`.
3. Người nhận có app, người gọi không phải người nhận: nếu `status === 'REPORTED'` và `lastReportedAt` khác `null` và `now − lastReportedAt >= SILENT_PAYEE_MS` thì: người gọi khác người trả → `PROXY`; người gọi là người trả → `PROXY_NOT_ALLOWED`. Không thoả điều kiện 7 ngày → `FORBIDDEN`.
4. Người nhận là người chỉ tên: người gọi khác người trả → `PROXY`. Người gọi là người trả: nếu `appMemberIds` bỏ người trả ra mà rỗng → `SELF`; còn người khác → `PROXY_NOT_ALLOWED`.

- [ ] **Step 1: Viết kiểm thử chưa qua**

Hàm `eq(id, amount, payer, ids)` dưới đây giống hệt hàm cùng tên trong `shares.test.ts` của nhiệm vụ 3: tạo một khoản `EQUAL_ALL`, mỗi người trong `ids` có `weight: 1`.

```ts
it('AC-F05-02: ví dụ trang 35 của mockup', () => {
  const ids = ['nam', 'an', 'linh', 'minh'];
  const s = settle([
    eq('e1', 2400000n, 'nam', ids), eq('e2', 1600000n, 'an', ids), eq('e3', 800000n, 'linh', ids),
  ], ids, 'nam');
  expect(s.totalMinor).toBe(4800000n);
  expect(s.members.map((m) => [m.memberId, m.paidMinor, m.shareMinor, m.netMinor])).toEqual([
    ['nam', 2400000n, 1200000n, 1200000n], ['an', 1600000n, 1200000n, 400000n],
    ['linh', 800000n, 1200000n, -400000n], ['minh', 0n, 1200000n, -1200000n],
  ]);
  expect(s.roundingRemainderMinor).toBe(0n);
  expect(s.transfers).toEqual([
    { fromMemberId: 'minh', toMemberId: 'nam', amountMinor: 1200000n },
    { fromMemberId: 'linh', toMemberId: 'an', amountMinor: 400000n },
  ]);
});
it('ví dụ plan.md: 3 ticket, 6 người', () => {
  const all = ['A', 'B', 'C', 'D', 'E', 'F'];
  const ex = (id: string, amount: bigint, payer: string, parts: Record<string, bigint>): ExpenseInput => ({
    id, amountMinor: amount, payerMemberId: payer, splitKind: 'EXACT',
    shares: Object.entries(parts).map(([memberId, exactMinor]) => ({ memberId, exactMinor })),
  });
  const s = settle([
    ex('t1', 500n, 'E', { A: 100n, B: 100n, C: 100n, E: 200n }),
    ex('t2', 400n, 'A', { A: 100n, D: 100n, E: 100n, F: 100n }),
    ex('t3', 800n, 'E', { A: 100n, D: 300n, E: 400n }),
  ], all, 'E');
  expect(s.members.map((m) => m.netMinor)).toEqual([100n, -100n, -100n, -400n, 600n, -100n]);
  expect(s.transfers).toEqual([
    { fromMemberId: 'D', toMemberId: 'E', amountMinor: 400n },
    { fromMemberId: 'B', toMemberId: 'E', amountMinor: 100n },
    { fromMemberId: 'C', toMemberId: 'A', amountMinor: 100n },
    { fromMemberId: 'F', toMemberId: 'E', amountMinor: 100n },
  ]);
});
it('AC-F05-12 qua settle: phần dư 1 đồng thuộc chủ trip', () => {
  const s = settle([eq('e1', 100000n, 'a', ['a', 'b', 'c'])], ['a', 'b', 'c'], 'a');
  expect(s.roundingRemainderMinor).toBe(1n);
  expect(s.transfers).toEqual([
    { fromMemberId: 'b', toMemberId: 'a', amountMinor: 33333n },
    { fromMemberId: 'c', toMemberId: 'a', amountMinor: 33333n },
  ]);
});
it('không có khoản nào, hoặc một thành viên', () => {
  expect(settle([], ['a', 'b'], 'a').transfers).toEqual([]);
  expect(settle([eq('e1', 5000n, 'a', ['a'])], ['a'], 'a').transfers).toEqual([]);
});
it('người trả không có phần chia', () => {
  const s = settle([eq('e1', 90000n, 'a', ['b', 'c'])], ['a', 'b', 'c'], 'a');
  expect(s.members[0]).toEqual({ memberId: 'a', paidMinor: 90000n, shareMinor: 0n, netMinor: 90000n });
});
```

Tính chất (dùng lại bộ sinh của nhiệm vụ 3; đưa bộ sinh ra `packages/core/src/test-arbitraries.ts` nếu cần dùng chung, file này không xuất qua `index.ts`):

```ts
// S1: tổng netMinor === 0n.
// S2: transfers.length <= memberIds.length − 1 (và === 0 khi chỉ có một thành viên).
// S3: mọi amountMinor của transfers > 0n; fromMemberId !== toMemberId.
// S4: áp transfers vào netMinor (người chuyển cộng, người nhận trừ) thì mọi người về 0n.
// S5: gọi hai lần với cùng đầu vào cho kết quả toEqual nhau; xáo thứ tự expenses cũng vậy.
// S6: tổng paidMinor === tổng shareMinor === totalMinor.
```

```ts
// confirm.test.ts
const t0 = new Date('2026-11-01T00:00:00Z');
const days = (n: number) => new Date(t0.getTime() + n * 86400000);
const base: ConfirmInput = { payerMemberId: 'p', payeeMemberId: 'r', payeeHasApp: true,
  actorMemberId: 'r', appMemberIds: ['p', 'r', 'o'], status: 'REPORTED', lastReportedAt: t0, now: days(1) };
const kind = (patch: Partial<ConfirmInput>) => classifyConfirmation({ ...base, ...patch });

it('người nhận có app tự xác nhận', () => expect(kind({})).toEqual({ ok: true, kind: 'NORMAL' }));
it('AC-F05-15: xác nhận thẳng khi còn PENDING', () =>
  expect(kind({ status: 'PENDING', lastReportedAt: null })).toEqual({ ok: true, kind: 'NORMAL' }));
it('người khác không xác nhận hộ người nhận có app', () =>
  expect(kind({ actorMemberId: 'o' })).toEqual({ ok: false, reason: 'FORBIDDEN' }));
it('AC-F05-33: 6 ngày chưa được, đủ 7 ngày thì được', () => {
  expect(kind({ actorMemberId: 'o', now: days(6) })).toEqual({ ok: false, reason: 'FORBIDDEN' });
  expect(kind({ actorMemberId: 'o', now: days(7) })).toEqual({ ok: true, kind: 'PROXY' });
});
it('quá 7 ngày người trả vẫn không tự xác nhận', () =>
  expect(kind({ actorMemberId: 'p', now: days(8) })).toEqual({ ok: false, reason: 'PROXY_NOT_ALLOWED' }));
it('7 ngày chỉ tính khi đang REPORTED', () =>
  expect(kind({ actorMemberId: 'o', status: 'PENDING', now: days(30) })).toEqual({ ok: false, reason: 'FORBIDDEN' }));
it('AC-F05-14: xác nhận thay người chỉ tên', () =>
  expect(kind({ payeeHasApp: false, actorMemberId: 'o', appMemberIds: ['p', 'o'] })).toEqual({ ok: true, kind: 'PROXY' }));
it('AC-F05-22: người trả không xác nhận thay khi còn người có app khác', () =>
  expect(kind({ payeeHasApp: false, actorMemberId: 'p', appMemberIds: ['p', 'o'] }))
    .toEqual({ ok: false, reason: 'PROXY_NOT_ALLOWED' }));
it('AC-F05-23: tự xác nhận khi không còn ai khác có app', () =>
  expect(kind({ payeeHasApp: false, actorMemberId: 'p', appMemberIds: ['p'] })).toEqual({ ok: true, kind: 'SELF' }));
it('người không có app không xác nhận được', () =>
  expect(kind({ actorMemberId: 'x' })).toEqual({ ok: false, reason: 'FORBIDDEN' }));
```

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm --filter @dan/core test -- settlement confirm`
Expected: FAIL, chưa có `settle`, `classifyConfirmation`.

- [ ] **Step 3: Viết `settlement.ts` và `confirm.ts`**

- [ ] **Step 4: Chạy lại toàn bộ gói**

Run: `pnpm --filter @dan/core test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/settlement.ts packages/core/src/settlement.test.ts packages/core/src/confirm.ts packages/core/src/confirm.test.ts packages/core/src/index.ts
git commit -m "feat(core): số dư ròng, danh sách chuyển, phân loại xác nhận"
```

Nếu tạo `packages/core/src/test-arbitraries.ts` thì thêm vào `git add`.

---

### Task 5: Bộ phân tích câu (Backend Dev)

Spec mục 4.5. Yêu cầu: FR-F02-02, FR-F02-03, FR-F05-06, AC-F02-01, NFR-PERF-01.

**Files:**
- Create: `packages/core/src/categories.ts`, `packages/core/src/parser.ts`, `packages/core/src/parser.test.ts`
- Modify: `packages/core/src/index.ts`

**Interfaces:**
- Consumes: `parseVnAmount` (nhiệm vụ 2).
- Produces:

```ts
// categories.ts
export const CATEGORY_IDS = ['an-uong', 'di-chuyen', 'luu-tru', 'vui-choi', 'mua-sam', 'khac'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];
export const CATEGORY_LABELS: Record<CategoryId, string>;
// 'Ăn uống', 'Di chuyển', 'Lưu trú', 'Vui chơi', 'Mua sắm', 'Khác'
export function guessCategory(name: string): CategoryId | null;

// parser.ts
export type ParseMember = { id: string; displayName: string };
export type ParseContext = { members: ParseMember[]; currentMemberId: string; today: string }; // today: 'YYYY-MM-DD'
export type DraftSplit =
  | { kind: 'EQUAL_ALL' }
  | { kind: 'EQUAL_SUBSET'; memberIds: string[]; expectedCount: number | null };
export type DraftIssue = 'NO_NAME' | 'NO_AMOUNT' | 'SUBSET_INCOMPLETE' | 'SPLIT_COUNT_TOO_LARGE' | 'AMBIGUOUS_NAME';
export type ExpenseDraft = {
  name: string;
  amountMinor: bigint | null;
  category: CategoryId;          // 'khac' khi không đoán được
  categoryMatched: boolean;
  spentOn: string;               // 'YYYY-MM-DD'
  payerMemberId: string;
  split: DraftSplit;
  issues: DraftIssue[];          // rỗng nghĩa là lưu được ngay
};
export function parseExpenseSentence(text: string, ctx: ParseContext): ExpenseDraft;
```

Quy tắc:

- Không gọi mạng, không đọc đồng hồ: ngày lấy từ `ctx.today`. Phép tính ngày làm trên lịch (năm, tháng, ngày), không qua múi giờ.
- Từ khoá nhận cả dạng có dấu và không dấu, không phân biệt hoa thường: `hôm nay`/`hom nay`, `hôm qua`/`hom qua`, `hôm kia`/`hom kia` (lùi 0, 1, 2 ngày); `trả`/`tra`; `chia`; `đều`/`deu`.
- Số tiền: token đầu tiên mà `parseVnAmount` nhận. Số trần không đơn vị và không dấu ngăn chỉ tính là tiền khi từ 1.000 trở lên. Không có → `amountMinor: null` và vấn đề `NO_AMOUNT`.
- Người trả: mẫu `<tên thành viên> trả`. Không có thì là `ctx.currentMemberId`.
- Cách chia: `chia đều` → `EQUAL_ALL`. `chia N`: N bằng số thành viên → `EQUAL_ALL`; N nhỏ hơn → `EQUAL_SUBSET` với `memberIds: []`, `expectedCount: N`, vấn đề `SUBSET_INCOMPLETE`; N lớn hơn số thành viên hoặc N bằng 0 → `EQUAL_ALL` kèm vấn đề `SPLIT_COUNT_TOO_LARGE`. `chia <tên>, <tên>…` (ngăn bằng dấu phẩy hoặc chữ `và`) → `EQUAL_SUBSET` với các `memberIds` theo thứ tự xuất hiện, `expectedCount: null`. Không có mệnh đề chia → `EQUAL_ALL`.
- Khớp tên thành viên: so nguyên từ, không phân biệt hoa thường, ưu tiên tên dài hơn. Khớp đúng cả dấu thì lấy (gõ `an` khớp đúng thành viên `An`). Nếu không ai khớp đúng dấu mà có người khớp khi bỏ dấu: lấy khi có đúng một thành viên khớp; nhiều hơn một thì không gán và thêm vấn đề `AMBIGUOUS_NAME`. Tên chỉ được nhận ở hai vị trí: ngay trước `trả`, và sau `chia`.
- Tên khoản: phần còn lại sau khi bỏ mệnh đề chia, mệnh đề người trả, từ chỉ ngày và token số tiền; gộp khoảng trắng; bỏ dấu câu ở hai đầu. Tên rỗng → vấn đề `NO_NAME`.
- `issues` luôn theo thứ tự cố định: `NO_NAME`, `NO_AMOUNT`, `SUBSET_INCOMPLETE`, `SPLIT_COUNT_TOO_LARGE`, `AMBIGUOUS_NAME`.
- Danh mục: `guessCategory(name)`; `null` thì `category: 'khac'`, `categoryMatched: false`. Danh sách từ khoá do người dựng chọn, nhưng phải thoả các kiểm thử dưới đây.
- Hàm không bao giờ ném lỗi, với mọi chuỗi đầu vào. Mỗi vấn đề xuất hiện tối đa một lần trong `issues`.

- [ ] **Step 1: Viết kiểm thử chưa qua**

```ts
const members = [
  { id: 'm-nam', displayName: 'Nam' }, { id: 'm-an', displayName: 'An' },
  { id: 'm-linh', displayName: 'Linh' }, { id: 'm-minh', displayName: 'Minh' },
];
const ctx: ParseContext = { members, currentMemberId: 'm-nam', today: '2026-11-17' };
const p = (text: string, c: ParseContext = ctx) => parseExpenseSentence(text, c);

it('AC-F02-01: trà sữa 35k hôm qua', () => {
  expect(p('trà sữa 35k hôm qua')).toEqual({
    name: 'trà sữa', amountMinor: 35000n, category: 'an-uong', categoryMatched: true,
    spentOn: '2026-11-16', payerMemberId: 'm-nam', split: { kind: 'EQUAL_ALL' }, issues: [],
  });
});
it('FR-F05-06: lẩu 600k An trả chia 4', () => {
  expect(p('lẩu 600k An trả chia 4')).toMatchObject({
    name: 'lẩu', amountMinor: 600000n, spentOn: '2026-11-17',
    payerMemberId: 'm-an', split: { kind: 'EQUAL_ALL' }, issues: [],
  });
});
it('tiền nhà 4tr5', () =>
  expect(p('tiền nhà 4tr5')).toMatchObject({ name: 'tiền nhà', amountMinor: 4500000n, category: 'luu-tru' }));
it('chia N nhỏ hơn số thành viên thì chưa lưu được', () =>
  expect(p('xăng 400k chia 2')).toMatchObject({
    name: 'xăng', category: 'di-chuyen',
    split: { kind: 'EQUAL_SUBSET', memberIds: [], expectedCount: 2 }, issues: ['SUBSET_INCOMPLETE'],
  }));
it('chia theo tên', () =>
  expect(p('vé 300k chia An, Linh')).toMatchObject({
    name: 'vé', split: { kind: 'EQUAL_SUBSET', memberIds: ['m-an', 'm-linh'], expectedCount: null }, issues: [],
  }));
it('chia theo tên với chữ và', () =>
  expect(p('vé 300k chia An và Minh').split).toEqual({ kind: 'EQUAL_SUBSET', memberIds: ['m-an', 'm-minh'], expectedCount: null }));
it('chia đều', () => expect(p('cà phê 90k chia đều').split).toEqual({ kind: 'EQUAL_ALL' }));
it('hôm kia và người trả ở giữa câu', () =>
  expect(p('hôm kia taxi 120k Minh trả')).toMatchObject({ name: 'taxi', spentOn: '2026-11-15', payerMemberId: 'm-minh' }));
it('chia N lớn hơn số thành viên', () =>
  expect(p('lẩu 600k chia 9')).toMatchObject({ split: { kind: 'EQUAL_ALL' }, issues: ['SPLIT_COUNT_TOO_LARGE'] }));
it('không có số tiền', () =>
  expect(p('lẩu')).toMatchObject({ name: 'lẩu', amountMinor: null, issues: ['NO_AMOUNT'] }));
it('không đoán được danh mục', () =>
  expect(p('quà 200k')).toMatchObject({ category: 'khac', categoryMatched: false }));
it('số trần nhỏ hơn 1.000 không phải tiền', () =>
  expect(p('cơm 35')).toMatchObject({ name: 'cơm 35', amountMinor: null }));
it('số trần từ 1.000 là tiền', () =>
  expect(p('cơm 35000')).toMatchObject({ name: 'cơm', amountMinor: 35000n }));
it('gõ không dấu', () =>
  expect(p('lau 600k an tra chia deu hom qua')).toMatchObject({
    name: 'lau', amountMinor: 600000n, payerMemberId: 'm-an', spentOn: '2026-11-16', split: { kind: 'EQUAL_ALL' },
  }));
it('lùi ngày qua đầu tháng và năm nhuận', () => {
  expect(p('phở 50k hôm qua', { ...ctx, today: '2026-03-01' }).spentOn).toBe('2026-02-28');
  expect(p('phở 50k hôm kia', { ...ctx, today: '2028-03-01' }).spentOn).toBe('2028-02-28');
  expect(p('phở 50k hôm qua', { ...ctx, today: '2027-01-01' }).spentOn).toBe('2026-12-31');
});

// Review Focus 1
it.each(['', '   ', '\n\t', '35k', 'chia', 'trả', 'An trả', 'chia ,,,', '🍜🍜🍜'])(
  'không ném lỗi với %j', (text) => expect(() => p(text)).not.toThrow());
it('câu rỗng', () =>
  expect(p('   ')).toMatchObject({ name: '', amountMinor: null, payerMemberId: 'm-nam', issues: ['NO_NAME', 'NO_AMOUNT'] }));
it('chỉ có số tiền', () => expect(p('35k')).toMatchObject({ name: '', amountMinor: 35000n, issues: ['NO_NAME'] }));
// Tính chất: với mọi chuỗi (fc.string, fc.fullUnicodeString), parseExpenseSentence không ném lỗi,
// payerMemberId thuộc ctx.members, spentOn khớp /^\d{4}-\d{2}-\d{2}$/, issues không có phần tử trùng.

// Review Focus 2
it('ăn sáng không bị hiểu là An trả', () =>
  expect(p('ăn sáng 50k')).toMatchObject({ name: 'ăn sáng', payerMemberId: 'm-nam', category: 'an-uong', issues: [] }));
it('tên thành viên trong tên khoản không phải người trả', () =>
  expect(p('quà cho An 200k')).toMatchObject({ name: 'quà cho An', payerMemberId: 'm-nam' }));
describe('An và Ân cùng trip', () => {
  const c2 = { ...ctx, members: [...members, { id: 'm-an2', displayName: 'Ân' }] };
  it('có dấu thì khớp đúng người', () => {
    expect(p('phở 80k Ân trả', c2).payerMemberId).toBe('m-an2');
    expect(p('phở 80k An trả', c2).payerMemberId).toBe('m-an');
  });
  it('gõ không dấu khớp đúng người tên không dấu', () =>
    expect(p('pho 80k an tra', c2)).toMatchObject({ payerMemberId: 'm-an', issues: [] }));
});
describe('khớp khi bỏ dấu', () => {
  const only = (extra: ParseMember[]) =>
    ({ ...ctx, members: [{ id: 'm-nam', displayName: 'Nam' }, ...extra] });
  it('một người khớp thì lấy', () =>
    expect(p('pho 80k an tra', only([{ id: 'm-an2', displayName: 'Ân' }])).payerMemberId).toBe('m-an2'));
  it('hai người khớp thì không đoán', () =>
    expect(p('pho 80k an tra', only([{ id: 'm-an2', displayName: 'Ân' }, { id: 'm-an3', displayName: 'Ấn' }])))
      .toMatchObject({ payerMemberId: 'm-nam', issues: ['AMBIGUOUS_NAME'] }));
});
it('tên dài được ưu tiên', () => {
  const c3 = { ...ctx, members: [...members, { id: 'm-an-nhien', displayName: 'An Nhiên' }] };
  expect(p('lẩu 600k An Nhiên trả', c3)).toMatchObject({ name: 'lẩu', payerMemberId: 'm-an-nhien' });
});

// NFR-PERF-01 (số đo tham khảo, không phải số đo cổng 1)
it('1.000 lần phân tích với 50 thành viên dưới 300 ms', () => {
  const big = { ...ctx, members: Array.from({ length: 50 }, (_, i) => ({ id: `m${i}`, displayName: `Bạn ${i}` })), currentMemberId: 'm0' };
  const t = performance.now();
  for (let i = 0; i < 1000; i++) p('lẩu 600k Bạn 7 trả chia Bạn 1, Bạn 2 hôm qua', big);
  expect(performance.now() - t).toBeLessThan(300);
});
```

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm --filter @dan/core test -- parser`
Expected: FAIL, chưa có `parseExpenseSentence`.

- [ ] **Step 3: Viết `categories.ts` và `parser.ts`**

- [ ] **Step 4: Chạy lại toàn bộ gói**

Run: `pnpm --filter @dan/core test`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add packages/core/src/categories.ts packages/core/src/parser.ts packages/core/src/parser.test.ts packages/core/src/index.ts
git commit -m "feat(core): bộ phân tích câu ghi khoản"
```

---

### Task 6: Hợp đồng OpenAPI (Architect)

Nguồn: `docs/SAD.md` mục 5 (quy ước, bảng lỗi, danh sách điểm cuối, ví dụ), mục 7.2 (phân quyền), mục 7.3 (trang web); spec mục 4.2, 4.2a, 4.4, 4.7. Hợp đồng phải đủ cho cả lát 1 tới 7; trong lúc một lát đang làm, hợp đồng không đổi.

**Files:**
- Create: `docs/api/openapi.yaml`, `docs/api/contract.test.ts`, `docs/api/README.md`

**Interfaces:**
- Consumes: `pnpm gen:api`, vitest ở gốc, `@apidevtools/swagger-parser`, `yaml` (nhiệm vụ 1). `CATEGORY_IDS` của nhiệm vụ 5 là sáu giá trị `an-uong`, `di-chuyen`, `luu-tru`, `vui-choi`, `mua-sam`, `khac`.
- Produces: `docs/api/openapi.yaml` (OpenAPI 3.1.0). Kiểu sinh ra ở `apps/server/src/gen/api.d.ts` và `apps/web/src/gen/api.d.ts` với `paths`, `components`, `operations`.

Quyết định của hợp đồng:

- Mọi đường dẫn nằm dưới `/v1`, trừ `GET /s/{token}` (trả `text/html`).
- Tên trường JSON là `snake_case`. Mã định danh là `uuid`. Thời gian là `date-time` UTC. Ngày của khoản chi (`spent_at`) là `date-time`.
- Mọi trường tiền có tên kết thúc bằng `_minor`, kiểu `integer`, `format: int64`, kèm `currency` (chuỗi 3 ký tự) ở đối tượng chứa nó. Toàn file không có `type: number`.
- Mỗi operation có `operationId` dạng camelCase, duy nhất.
- `securitySchemes.bearerAuth` (HTTP bearer) áp cho mọi operation, trừ `/auth/dev`, `/auth/apple`, `/auth/refresh`, `/s/{token}`.
- Lỗi: schema `Error` đúng dạng SAD 5.1 (`error.code`, `error.message`, `error.details`). `error.code` là enum gồm đúng các giá trị: `VALIDATION_FAILED`, `SHARES_MISMATCH`, `UNAUTHENTICATED`, `FORBIDDEN`, `PROXY_NOT_ALLOWED`, `NOT_FOUND`, `TRIP_NOT_OPEN`, `REVIEW_BLOCKED`, `LIMIT_EXCEEDED`, `INVITATION_EXPIRED`, `RATE_LIMITED`, `NOT_IMPLEMENTED`. Mỗi operation khai các mã lỗi nó có thể trả.
- Mọi `POST` dưới `/v1`, trừ `/auth/*` và `/dev/*`, có tham số tiêu đề `Idempotency-Key` bắt buộc.
- `PUT /trips/{tripId}/expenses/{expenseId}` khai cả `201` và `200`; thân yêu cầu có trường tuỳ chọn `resolves_report_id` (SAD 5.2, vòng 3). `PATCH` khoản có `base_version`.
- Điểm cuối chưa làm ở vòng này (`POST /auth/apple`, `PUT /me/devices/{deviceId}`) có `x-not-implemented: true` và phản hồi `501` với lỗi `NOT_IMPLEMENTED`.
- Điểm cuối chỉ có ở chế độ thử có `x-dev-only: true`: `POST /auth/dev`, `GET /auth/dev/users`, `POST /dev/clock/advance`, `POST /dev/jobs/run`.
- `GET /me` trả cả tài khoản nhận tiền của chính người gọi (hoặc `null`).
- Tài khoản nhận tiền của người khác chỉ xuất hiện trong `GET /debts/{debtId}`, và schema ghi rõ nó là `null` khi người gọi không phải người trả của khoản nợ đó, khi khoản đã `PAID`, hoặc khi người nhận chưa nhập (FR-F05-26c, 26d, 27d).
- Thành viên có `has_app: boolean`; xác nhận có `by_proxy`, `self_confirmed` (FR-F05-28d, 28f).
- `GET /trips/{tripId}/stream` là `text/event-stream`; ứng dụng đọc bằng `fetch` với tiêu đề `Authorization`, nên mã phiên không nằm trong URL. Sự kiện chỉ mang `trip_id` và `seq`; có thêm sự kiện báo có thông báo mới (spec 4.7).
- Thông báo (`GET /notifications`) không chứa số tiền hay tên người: chỉ `kind`, `trip_id`, `entity_id`, thời gian, đã đọc hay chưa (spec 4.7).
- Hai điểm cuối thêm so với SAD 5.2, vì SAD 2.7 và FR-F05-27e có trạng thái "thu hồi" mà SAD 5.2 không có lệnh: `DELETE /trips/{tripId}/invitations/{invitationId}` và `DELETE /trips/{tripId}/members/{memberId}/web-link`. Ghi lý do này trong `docs/api/README.md`, cùng bảng các chỗ khác SAD.
- Hình dạng phản hồi bám ví dụ ở SAD 5.3. Chỗ SAD không cho ví dụ thì Architect thiết kế, miễn là đủ dữ liệu cho màn hình tương ứng ở SAD mục 10 và giữ được ma trận phân quyền SAD 7.2.

- [ ] **Step 1: Viết kiểm thử chưa qua (`docs/api/contract.test.ts`)**

```ts
const OPERATIONS: [method: string, path: string][] = [
  ['post', '/v1/auth/apple'], ['post', '/v1/auth/dev'], ['get', '/v1/auth/dev/users'], ['post', '/v1/auth/refresh'],
  ['get', '/v1/me'], ['patch', '/v1/me'], ['delete', '/v1/me'],
  ['put', '/v1/me/payout-account'], ['delete', '/v1/me/payout-account'], ['put', '/v1/me/devices/{deviceId}'],
  ['post', '/v1/trips'], ['get', '/v1/trips'],
  ['get', '/v1/trips/{tripId}'], ['patch', '/v1/trips/{tripId}'], ['delete', '/v1/trips/{tripId}'],
  ['post', '/v1/trips/{tripId}/members'], ['patch', '/v1/trips/{tripId}/members/{memberId}'],
  ['post', '/v1/trips/{tripId}/invitations'], ['delete', '/v1/trips/{tripId}/invitations/{invitationId}'],
  ['post', '/v1/invitations/accept'],
  ['put', '/v1/trips/{tripId}/members/{memberId}/payout-account'],
  ['post', '/v1/trips/{tripId}/members/{memberId}/web-link'], ['delete', '/v1/trips/{tripId}/members/{memberId}/web-link'],
  ['put', '/v1/trips/{tripId}/expenses/{expenseId}'], ['patch', '/v1/trips/{tripId}/expenses/{expenseId}'],
  ['delete', '/v1/trips/{tripId}/expenses/{expenseId}'], ['get', '/v1/trips/{tripId}/expenses'],
  ['get', '/v1/trips/{tripId}/expenses/{expenseId}/history'],
  ['post', '/v1/trips/{tripId}/review'], ['post', '/v1/trips/{tripId}/missing-reports'],
  ['get', '/v1/trips/{tripId}/missing-reports'], ['post', '/v1/missing-reports/{reportId}/resolve'],
  ['post', '/v1/trips/{tripId}/reopen'], ['post', '/v1/trips/{tripId}/force-lock'],
  ['get', '/v1/trips/{tripId}/settlement'], ['get', '/v1/debts'], ['get', '/v1/debts/{debtId}'],
  ['post', '/v1/debts/{debtId}/report-paid'], ['post', '/v1/debts/{debtId}/confirm'],
  ['post', '/v1/debts/{debtId}/dispute'], ['patch', '/v1/debts/{debtId}/reminders'],
  ['get', '/v1/trips/{tripId}/changes'], ['get', '/v1/trips/{tripId}/stream'],
  ['get', '/v1/notifications'], ['post', '/v1/notifications/{notificationId}/read'],
  ['get', '/v1/banks'], ['post', '/v1/dev/clock/advance'], ['post', '/v1/dev/jobs/run'],
  ['get', '/s/{token}'],
];
const ERROR_CODES = ['VALIDATION_FAILED', 'SHARES_MISMATCH', 'UNAUTHENTICATED', 'FORBIDDEN', 'PROXY_NOT_ALLOWED',
  'NOT_FOUND', 'TRIP_NOT_OPEN', 'REVIEW_BLOCKED', 'LIMIT_EXCEEDED', 'INVITATION_EXPIRED', 'RATE_LIMITED', 'NOT_IMPLEMENTED'];
const DEV_ONLY = ['/v1/auth/dev', '/v1/auth/dev/users', '/v1/dev/clock/advance', '/v1/dev/jobs/run'];
const NOT_IMPLEMENTED = [['post', '/v1/auth/apple'], ['put', '/v1/me/devices/{deviceId}']];
const NO_AUTH = ['/v1/auth/dev', '/v1/auth/apple', '/v1/auth/refresh', '/s/{token}'];

it('là OpenAPI 3.1 hợp lệ, mọi $ref trỏ đúng', async () => { /* SwaggerParser.validate; doc.openapi bắt đầu bằng '3.1' */ });
it('có đúng tập operation, không thừa không thiếu', () => { /* tập (method, path) của file toEqual tập OPERATIONS */ });
it('mỗi operation có operationId duy nhất dạng camelCase', () => {});
it('không có type: number ở bất kỳ đâu', () => { /* duyệt đệ quy cả file */ });
it('mọi thuộc tính tên *_minor là integer int64', () => { /* duyệt đệ quy mọi schema; phải tìm thấy ít nhất 10 thuộc tính như vậy */ });
it('mọi tên thuộc tính trong schema là snake_case', () => { /* /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/ */ });
it('error.code là đúng enum ERROR_CODES', () => {});
it('mọi POST dưới /v1 trừ /auth và /dev đòi Idempotency-Key', () => { /* required: true, in: header */ });
it('PUT khoản chi khai cả 200 và 201, có resolves_report_id', () => {});
it('điểm cuối thử mang x-dev-only, và chỉ chúng', () => {});
it('điểm cuối chưa làm mang x-not-implemented và phản hồi 501', () => {});
it('bearerAuth áp cho mọi operation trừ NO_AUTH', () => {});
it('GET /s/{token} trả text/html', () => {});
it('GET stream trả text/event-stream', () => {});
it('category là enum sáu giá trị của CATEGORY_IDS', () => {});
it('thông báo không có trường tiền hay tên người', () => {
  /* schema của một thông báo không có thuộc tính nào tên *_minor, *name*, message, title, body */ });
it('trạng thái dùng đúng enum của SAD 2.3', () => {
  /* TripStatus: OPEN, IN_REVIEW, LOCKED, SETTLED; TripKind: TRIP, SINGLE;
     SplitKind: EQUAL_ALL, EQUAL_SUBSET, EXACT; DebtStatus: PENDING, REPORTED, PARTIAL, PAID;
     ReportStatus: PENDING, ADDED, REJECTED, UNRESOLVED_AT_LOCK */ });
```

Các chú thích `/* … */` nói kiểm thử phải khẳng định điều gì; Architect viết thân kiểm thử cho đúng điều đó, không để kiểm thử rỗng.

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm exec vitest run`
Expected: FAIL, chưa có `docs/api/openapi.yaml`.

- [ ] **Step 3: Viết `docs/api/openapi.yaml` và `docs/api/README.md`**

- [ ] **Step 4: Chạy kiểm thử và sinh kiểu**

Run: `pnpm exec vitest run && pnpm gen:api && pnpm --filter @dan/server exec tsc --noEmit && pnpm --filter @dan/web exec tsc --noEmit`
Expected: kiểm thử PASS; hai file `api.d.ts` được sinh; `tsc` không lỗi.

- [ ] **Step 5: Commit**

```bash
git add docs/api
git commit -m "feat(api): hợp đồng OpenAPI của bản đầu"
```

---

### Task 7: Lược đồ PostgreSQL (Architect)

Nguồn: `docs/SAD.md` mục 4.1 (bảng, cột), 4.2 (ràng buộc, chỉ mục); spec mục 4.2 dòng 3, 4, 7.

**Files:**
- Create: `apps/server/migrations/0001_init.sql`, `apps/server/migrations/0001_init.test.ts`
- Delete: `apps/server/migrations/.gitkeep`

**Interfaces:**
- Consumes: `resetTestDb()`, `closeTestDb()` từ `apps/server/test/helpers/db.ts`; `migrate()` (nhiệm vụ 1).
- Produces: các bảng `users`, `devices`, `sessions`, `payout_accounts`, `trips`, `trip_members`, `invitations`, `expenses`, `expense_shares`, `expense_history`, `missing_reports`, `debts`, `repayments`, `change_log`, `notifications`, `banks`, `idempotency_keys`.

Lược đồ là SAD 4.1 nguyên văn, với các thay đổi sau:

| Bảng | Thay đổi | Lý do |
|---|---|---|
| `users` | Bỏ `apple_subject`. Thêm `auth_provider text not null`, `auth_subject text not null`, duy nhất theo cặp | Spec 4.2 dòng 3 |
| mọi bảng | Không cột nào có `DEFAULT now()`. Cột thời gian bắt buộc thì `NOT NULL`, không mặc định | Lớp đồng hồ |
| `trips`, `invitations`, `expenses`, `missing_reports`, `debts`, `trip_members` | Thêm `created_at timestamptz not null` (ở `trip_members` tên là `joined_at`) | Nhắc nợ tính từ lúc tạo khoản nợ (SAD mục 9); chuyển quyền chủ trip cho người vào sớm nhất (spec 4.2a) |
| `trips` | Thêm `created_by_user_id uuid` (FK `users`, cho phép trống) | Liệt kê trip của tôi; trống sau khi người tạo xoá tài khoản |
| `notifications` (mới) | `id uuid PK`, `user_id uuid FK not null`, `trip_id uuid FK` (xoá trip thì xoá theo), `kind text not null`, `entity_id uuid`, `created_at timestamptz not null`, `read_at timestamptz`; chỉ mục `(user_id, created_at)` | Spec 4.2 dòng 4, 4.7. Không có cột nào chứa số tiền hay tên người |
| `banks` (mới) | `code text PK`, `name text not null`, `short_name text not null`, `bin char(6) not null unique`, `updated_at timestamptz not null` | Spec 4.2 dòng 7. Dữ liệu nạp ở lát 4 |
| `idempotency_keys` (mới) | `key text`, `user_id uuid`, `method text`, `path text`, `status_code int`, `response_body jsonb`, `created_at timestamptz not null`; khoá chính `(user_id, key)` | SAD 5.1: nhớ kết quả 24 giờ |

Ràng buộc phải có trong DDL (SAD 4.2):

- `payout_accounts`: đúng một trong `user_id`, `trip_member_id` có giá trị (`CHECK`); mỗi `user_id` tối đa một dòng, mỗi `trip_member_id` tối đa một dòng.
- `trips`: `status` thuộc `OPEN`, `IN_REVIEW`, `LOCKED`, `SETTLED`; `kind` thuộc `TRIP`, `SINGLE`; `review_round` từ 0 tới 3; `currency` đúng 3 ký tự; `version` mặc định 0.
- `trip_members`: mỗi trip tối đa một dòng `is_owner = true` (chỉ mục duy nhất một phần); `(trip_id, user_id)` duy nhất khi `user_id` có giá trị.
- `invitations`: `token_hash` duy nhất; `code` duy nhất trong các dòng `status = 'ACTIVE'`; `status` thuộc `ACTIVE`, `ACCEPTED`, `EXPIRED`, `REVOKED`.
- `expenses`: `amount_minor > 0`; `split_kind` thuộc ba giá trị của SAD 2.3.
- `expense_shares`: khoá chính `(expense_id, member_id)`; `weight` nếu có thì `>= 1`; `exact_minor` nếu có thì `>= 0`.
- `debts`: `from_member_id <> to_member_id`; `amount_minor > 0`; `0 <= paid_minor <= amount_minor`; `status` thuộc bốn giá trị của SAD 2.3; `reminders_sent` từ 0 tới 3; `auto_remind` mặc định `true`.
- `repayments`: `amount_minor > 0`.
- `missing_reports`: `status` thuộc bốn giá trị của SAD 2.3; `description` không rỗng sau khi cắt khoảng trắng; `review_round` từ 1 tới 3.
- `change_log`: `seq bigint` tự tăng, khoá chính; chỉ mục `(trip_id, seq)`.
- Khoá ngoại: xoá trip thì xoá theo thành viên, lời mời, khoản chi, phần chia, lịch sử, báo thiếu, khoản nợ, lần trả, nhật ký thay đổi. Xoá `users` **không** xoá `trip_members`; `trip_members.user_id` về trống (`ON DELETE SET NULL`) (PV-06).
- Chỉ mục ở cuối SAD 4.2.

Giới hạn 50 thành viên, 2.000 khoản và các ràng buộc tổng không nằm trong DDL; chúng được kiểm trong giao dịch ở các lát sau.

- [ ] **Step 1: Viết kiểm thử chưa qua (`apps/server/migrations/0001_init.test.ts`)**

Kiểm thử dùng `resetTestDb()` rồi chạy SQL thật. Mỗi dòng dưới đây là một `it`, khẳng định đúng điều được ghi (lệnh bị từ chối thì khẳng định mã lỗi PostgreSQL: `23505` trùng duy nhất, `23514` vi phạm `CHECK`, `23503` khoá ngoại, `23502` thiếu giá trị):

```ts
it('có đủ 17 bảng của mục Produces, cộng schema_migrations');
it('không cột nào trong schema public có mặc định chứa now() hay CURRENT_TIMESTAMP');   // truy vấn information_schema.columns
it('mọi cột tên *_minor là bigint');                                                     // information_schema
it('chạy migrate lần hai trả [] và không lỗi');                                          // Review Focus 5
it('users: trùng (auth_provider, auth_subject) → 23505; cùng subject khác provider thì được');
it('trip_members: hai chủ trip trong một trip → 23505');
it('trip_members: cùng user hai lần trong một trip → 23505; hai người chỉ tên (user_id trống) thì được');
it('trips: status lạ → 23514; review_round = 4 → 23514; kind lạ → 23514');
it('expenses: amount_minor = 0 → 23514; amount_minor = 9007199254740991 thì lưu và đọc lại đúng');
it('expense_shares: trùng (expense_id, member_id) → 23505; weight = 0 → 23514; exact_minor = -1 → 23514');
it('payout_accounts: cả hai chủ đều có → 23514; cả hai đều trống → 23514; hai dòng cùng user_id → 23505');
it('invitations: hai dòng ACTIVE cùng code → 23505; một ACTIVE một EXPIRED cùng code thì được; trùng token_hash → 23505');
it('debts: from = to → 23514; paid_minor > amount_minor → 23514; reminders_sent = 4 → 23514');
it('repayments: amount_minor = 0 → 23514');
it('missing_reports: description toàn khoảng trắng → 23514; review_round = 0 → 23514');
it('change_log: seq tăng dần qua ba lần chèn');
it('xoá trip thì xoá theo members, expenses, shares, debts, repayments, change_log, missing_reports, invitations');
it('xoá user thì trip_members còn nguyên với user_id trống và display_name cũ');           // PV-06
it('chèn thiếu created_at vào trips → 23502');
```

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm db:up && pnpm --filter @dan/server test -- 0001_init`
Expected: FAIL, chưa có bảng.

- [ ] **Step 3: Viết `0001_init.sql`**

- [ ] **Step 4: Chạy lại toàn bộ máy chủ, rồi áp vào DB dev**

Run: `pnpm --filter @dan/server test && pnpm db:migrate`
Expected: PASS; `db:migrate` in `0001_init.sql`.

- [ ] **Step 5: Commit**

```bash
git add apps/server/migrations
git commit -m "feat(db): lược đồ PostgreSQL của bản đầu"
```

---

### Task 8: Sáu màn thiết kế còn thiếu (UI Designer)

Nguồn: `docs/SAD.md` mục 10 (màn hình, chỗ khác mockup), 7.3 (trang web); `docs/SRS.md` mục 3.1.1 (design system), 2.8 đoạn "Điều hướng của bản đầu", các FR được dẫn dưới đây; spec mục 4.9; `styles.css` ở gốc (bộ biến màu); `Dán — UI mockup.pdf` trang 5, 30 tới 38 để giữ cùng giọng thiết kế (đọc từng trang, không đọc cả file).

**Files:**
- Create: `docs/design/tokens.css`, `docs/design/README.md`, `docs/design/check-screens.mjs`
- Create: `docs/design/screens/chuyen-di.html`, `toi.html`, `dang-kiem-tra.html`, `bao-thieu.html`, `ket-toan.html`, `trang-nghia-vu.html` (cùng thư mục `docs/design/screens/`)

**Interfaces:**
- Consumes: `pnpm check:design` (script đã khai ở nhiệm vụ 1, trỏ tới `docs/design/check-screens.mjs`).
- Produces: `docs/design/tokens.css` định nghĩa trên `:root` các biến `--paper`, `--ink`, `--muted`, `--green`, `--mint`, `--line`, `--white` với đúng giá trị trong `styles.css` hiện có, cộng `--warning`, `--warning-bg`, `--danger`, `--highlight`, `--radius`, `--space-1` tới `--space-6` (lưới 4/8 điểm). Frontend Dev chép file này vào `apps/web` ở lát 1.

Quy tắc chung cho sáu màn:

- HTML tĩnh, CSS thuần, không JavaScript, không tài nguyên ngoài (không font, ảnh, script từ mạng). Năm màn của app dùng `<link rel="stylesheet" href="../tokens.css">`. Riêng `trang-nghia-vu.html` nhúng toàn bộ CSS trong thẻ `<style>` và không tham chiếu file nào khác, vì trang thật do máy chủ trả về một file duy nhất (AD-10).
- Bố cục bề ngang 390 điểm, một cột ở giữa trên màn hình rộng. `<html lang="vi">`. Vùng chạm tối thiểu 44 điểm. Không chỉ dựa vào màu để truyền nghĩa: trạng thái luôn có chữ.
- Tiền hiện dạng `35.000đ`, chữ số tabular. Dữ liệu mẫu dùng ví dụ trang 35 của mockup: trip "Đà Lạt 3 ngày", Nam (chủ trip), An, Linh, Minh; tổng 4.800.000đ; Minh → Nam 1.200.000đ; Linh → An 400.000đ.
- Năm màn của app có thanh dưới là `<nav data-bottom-nav>` với đúng ba mục: **Chuyến đi**, nút **+**, **Tôi**. Không có **Sổ**, **Thống kê**.
- Mỗi màn vẽ đủ các trạng thái được liệt kê, xếp dọc trong cùng file, mỗi trạng thái là một `<section data-state="…">` có tiêu đề nói rõ trạng thái.
- Câu chữ riêng tư không dùng cụm "không rời máy".

| File | Nội dung bắt buộc | `data-state` bắt buộc |
|---|---|---|
| `chuyen-di.html` | Danh sách trip của tôi kèm trạng thái bằng chữ (Đang mở, Đang kiểm tra, Đã khoá, Đã quyết toán); lối vào **Tạo trip**, **Nhập mã mời**, **Chia một khoản**; mục **Nợ** tách **Người khác nợ bạn** và **Bạn nợ người khác**; biểu tượng hộp thông báo có số đếm | `co-trip`, `chua-co-trip` |
| `toi.html` | Tên hiển thị sửa được; tài khoản nhận tiền (ngân hàng, số tài khoản, tên chủ tài khoản) với bước xem lại trước khi lưu và câu nói rõ Dán không thu hồi được mã VietQR người khác đã lưu (PV-05) và không kiểm được số tài khoản (FR-F05-26e); **Xoá tài khoản nhận tiền**; **Xoá tài khoản Dán**; dòng ghi câu chữ riêng tư là bản nháp chưa qua rà soát pháp lý | `chua-co-tai-khoan-nhan-tien`, `da-co-tai-khoan-nhan-tien`, `xem-lai-truoc-khi-luu` |
| `dang-kiem-tra.html` | Trip chỉ xem: nhãn **Đang kiểm tra**, số vòng (ví dụ "Vòng 1/3"), thời gian còn lại của 24 giờ, danh sách khoản và số dư vẫn xem được, không có nút thêm/sửa/xoá khoản; nút **Báo thiếu khoản**; với chủ trip: danh sách báo thiếu đã nhận và nút **Mở lại sớm**; vòng 3: chủ trip thấy **Bổ sung khoản** cạnh từng báo thiếu và nút **Khoá trip** | `thanh-vien-vong-1`, `chu-trip-co-bao-thieu`, `chu-trip-vong-3` |
| `bao-thieu.html` | Form báo thiếu: mô tả ngắn (bắt buộc), số tiền ước chừng; nút gửi bị vô hiệu khi mô tả trống. Màn xử lý của chủ trip: từng báo thiếu với **Bổ sung khoản** hoặc **Từ chối** kèm ô lý do. Kết quả người báo thấy: **Đã bổ sung**, **Đã từ chối** kèm lý do, **Chưa xử lý khi khoá** | `form-trong`, `form-da-dien`, `chu-trip-xu-ly`, `nguoi-bao-thay-ket-qua` |
| `ket-toan.html` | Bảng đã trả, phần chia, số dư ròng từng người; danh sách chuyển. Một khoản chuyển ở từng trạng thái: **Chờ**, **Đã báo trả**, **Trả một phần** (kèm số còn nợ), **Đã trả**; nhãn **xác nhận thay** kèm tên người làm, nhãn **tự xác nhận**; khoản chưa có tài khoản nhận tiền ghi rõ "Chưa có thông tin chuyển khoản"; khoản có VietQR (ô vuông giữ chỗ bằng SVG nội tuyến), nội dung chuyển khoản, câu nhắc đối chiếu tên trong ứng dụng ngân hàng; nút **Báo đã chuyển**, **Xác nhận đã nhận**, **Chưa nhận được**; ghi chú phần dư làm tròn do chủ trip chịu; báo thiếu chưa xử lý khi khoá hiện như ghi chú | `nguoi-tra`, `nguoi-nhan`, `chua-co-tai-khoan`, `da-quyet-toan` |
| `trang-nghia-vu.html` | Trang cho người chỉ tên: tên chung "Dán"; khoản phải trả hoặc được nhận của đúng người đó, tên người đối ứng, trạng thái bằng chữ; VietQR (SVG giữ chỗ nội tuyến) và thông tin ngân hàng cho khoản phải trả chưa xong; khoản **Đã trả** chỉ hiện trạng thái, không có thông tin ngân hàng; nhãn **tự xác nhận** kèm câu hướng dẫn báo chủ trip nếu không đúng; không có nút báo trả hay xác nhận; không có số dư hay tên thành viên không liên quan. `<meta name="robots" content="noindex, nofollow">`, `<meta name="referrer" content="no-referrer">`, `<title>Dán</title>`, không có thẻ `og:` nào chứa số tiền, tên người hay tên trip | `phai-tra`, `duoc-nhan`, `da-tra`, `tu-xac-nhan`, `link-het-han` |

`docs/design/README.md`: bảng đối chiếu màn → FR của SRS → `data-state`, và các component dùng lại (SRS 3.1.1) có trong từng màn.

- [ ] **Step 1: Viết `docs/design/check-screens.mjs` trước (đây là kiểm thử)**

Script Node thuần, không phụ thuộc gói nào. Với sáu file trên, nó kiểm và in từng lỗi, thoát mã 1 nếu có lỗi:

1. File tồn tại; có `<html lang="vi">` và `<meta name="viewport"`.
2. Không có `<script`, `http://`, `https://`, `@import`, `url(` trỏ ra ngoài (cho phép `data:`); không có thuộc tính `on*=`.
3. Có đủ mọi `data-state` ở bảng trên.
4. Năm màn app: có `<nav data-bottom-nav>`; bên trong có `Chuyến đi` và `Tôi`, không có `Sổ` hay `Thống kê`.
5. Không file nào chứa chuỗi `không rời máy`.
6. `trang-nghia-vu.html`: không có `<link`, không có `<button`, `<form`, `<input`; có hai thẻ meta `robots` và `referrer` như trên; `<title>` đúng là `Dán`; không có `og:`; dung lượng file dưới 200.000 byte; trong `data-state="da-tra"` không có chuỗi `Số tài khoản`.
7. `dang-kiem-tra.html`: trong `data-state="thanh-vien-vong-1"` không có `Sửa`, `Xoá`, `Thêm khoản`.
8. `bao-thieu.html`: trong `data-state="form-trong"` nút gửi có thuộc tính `disabled`.
9. `tokens.css`: bảy biến màu gốc có đúng giá trị `#f5f3ed`, `#242d29`, `#657067`, `#2e694e`, `#e6eee5`, `#dedfd5`, `#fffefa`.

- [ ] **Step 2: Chạy để thấy chưa qua**

Run: `pnpm check:design`
Expected: thoát mã 1, liệt kê sáu file chưa tồn tại.

- [ ] **Step 3: Viết `tokens.css`, sáu màn, `README.md`**

- [ ] **Step 4: Chạy lại**

Run: `pnpm check:design`
Expected: in `6 màn đạt`, thoát mã 0.

- [ ] **Step 5: Commit**

```bash
git add docs/design
git commit -m "docs(design): sáu màn chưa có trong mockup và bộ biến giao diện"
```

---

## Điều kiện xong của lát 0

- `pnpm test` qua toàn bộ; `pnpm check:design` qua.
- `pnpm dev` bật được DB, máy chủ (`/healthz`) và web trên ba cổng đã định, chỉ nghe `127.0.0.1`.
- Reviewer không còn phát hiện mức nghiêm trọng nào để mở; mã đã commit.
- AC có kiểm thử ở lát này: AC-F02-01; phần tính của AC-F05-01, 02, 12, 13; phần quy tắc của AC-F05-14, 15, 22, 23, 33.
