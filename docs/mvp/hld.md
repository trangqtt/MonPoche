# MonPoche — High-Level Design (MVP 0.1.0)

| Field | Value |
|---|---|
| Version | 0.1.0 |
| Date | 2026-12-02 |
| Stack | Strict TypeScript, Bun workspaces, NestJS (`backend/`), Expo React Native (`frontend/`), PostgreSQL |
| Hosting | Azure App Service (Linux, Node 24) + Azure Database for PostgreSQL Flexible Server |
| Observability | Azure Application Insights + Log Analytics Workspace (`@azure/monitor-opentelemetry`) |
| Related docs | [MVP 0.1.0](./MVP-0.1.0.md), [Database](./database.md), [API](./api.md), [Plan](./plan.md) |

View diagrams via HTTP with `docs/diagrams.html?file=mvp/hld.md` (for example: Run `python3 -m http.server` inside `docs/`).

---

## 1. System Topology

```mermaid
flowchart LR
  subgraph MOBILE["Mobile App (Expo, TS)"]
    UI["2 Tabs: Calendar | Trips"]
    CLIENT["Typed fetch API Client"]
    UI --> CLIENT
  end

  subgraph AZURE["Azure (Southeast Asia)"]
    subgraph APP["Azure App Service (Node 24)"]
      API["NestJS API — backend/ (TS)<br/>HOST=0.0.0.0 · /v1 · /healthz"]
      OTEL["@azure/monitor-opentelemetry<br/>+ JSON stdout logs"]
      API --- OTEL
    end

    PG[("Azure PostgreSQL Flexible Server<br/>4 tables: users, trips,<br/>trip_members, expenses")]

    subgraph OBS["Observability (Azure Portal)"]
      AI["Application Insights<br/>traces · errors · metrics"]
      LAW[("Log Analytics Workspace<br/>API + Postgres logs (KQL)")]
      AI --> LAW
    end
  end

  CLIENT -- "HTTPS JSON (/v1)" --> API
  API -- "SQL Pool (pg)" --> PG
  OTEL -- "OTLP traces & metrics" --> AI
  API -- "App Service Log stream" --> LAW
  PG -- "Diagnostic logs & metrics" --> LAW
```

Core architectural rules:

- **Server-authoritative:** The backend owns all validation, exact integer balance math, and `OPEN <-> CLOSED` trip status transitions. The mobile app renders server responses and submits mutations.
- **Stateless API:** No in-memory session or balance cache, allowing Azure App Service restarts or scale-out without data drift.
- **Peer-to-peer only:** MonPoche never holds money or executes bank transfers; all repayments happen directly between users outside the app.

---

## 2. Backend Architecture (`backend/` — NestJS, Strict TypeScript)

```text
backend/src/
  telemetry.ts   # OpenTelemetry bootstrap loaded via --import before Nest/Express/pg
  main.ts        # Nest bootstrap: HOST/PORT, JSON ConsoleLogger, error filter, Swagger
  common/        # Global error filter, X-User-Id guard, Zod integer/date schemas
  db/            # pg Pool, transaction helper, SQL migrations/
  expenses/      # ExpensesController, ExpensesService (Feature 1: Personal + Calendar)
  trips/         # TripsController, TripsService (Feature 2: Trips, Tickets, Repayments)
  settlement/    # Pure TS engine: Actual/Ideal/Balance + greedy netting (no DB/HTTP imports)
```

- **HTTP layer:** Exposes `GET /healthz`, `/v1/expenses`, and `/v1/trips` (see [API](./api.md)). Uses Zod with NestJS `StandardSchemaValidationPipe` to reject floating-point numbers, non-positive amounts, and invalid `YYYY-MM-DD` dates at the boundary. A global exception filter formats errors as `{ error: { code, message, details } }`. `@nestjs/swagger` auto-generates OpenAPI JSON and Swagger UI (`/docs`, disabled in production).
- **Pure settlement module (`settlement/`):** Pure TypeScript functions taking `(members, tickets, repayments)` and returning `{ total_spent_minor, is_settled, balances, suggested_transfers }`. Uses exact integer arithmetic with zero database or HTTP dependencies for fast unit testing.
- **Transactional service layer:** Wraps multi-step writes in PostgreSQL transactions (`POST /v1/trips` with `initial_ticket`, ticket/repayment mutations plus automatic `trips.status` sync, `SUM(payees.ideal_minor) === amount_minor` and same-trip membership checks, and `MEMBER_IN_USE` deletion guards).
- **Data access (`db/`):** PostgreSQL connection pool (`pg`) with explicit SQL migrations matching the 4-table DDL in [Database](./database.md).

---

## 3. Mobile Architecture (`frontend/` — Expo React Native, Strict TypeScript)

```text
frontend/src/
  app/           # Expo Router: (tabs)/calendar, (tabs)/trips, trip/[id], modal sheets
  api/           # Typed fetch client (EXPO_PUBLIC_API_URL, X-User-Id) + shared DTO types
  components/    # MoneyText (tabular VND), CalendarGrid, BalanceRow, TransferCard
  utils/         # VND formatter, equal-split pre-fill helper (UI convenience only)
```

- **Navigation:** Two bottom tabs (`Calendar`, `Trips`) plus modal sheets (`Add/Edit Expense`, `New Trip / Quick Split`, `Add/Edit Ticket`, `Record Repayment`).
- **Single-request screen loads:** `GET /v1/trips/:tripId` returns full trip details, tickets, repayments, and computed `settlement` in one call. Ticket and repayment mutations return updated `{ settlement, trip_status }` directly so the UI updates without follow-up requests.
- **Equal-split helper:** In the Add/Edit Ticket form, an "Equal split" helper pre-fills `payees[].ideal_minor` (trip owner absorbs `< N` remainder) while letting the user override any participant's exact amount before submitting exact integers to the backend.
- **State and styling:** Lightweight screen hooks over the typed `fetch` client (no global Redux/Zustand store needed for two features). Uses tabular numerals and the warm paper palette from [tokens.css](../design/tokens.css).

---

## 4. Core Write Flow (Ticket and Direct P2P Repayment)

```mermaid
sequenceDiagram
  actor U as User
  participant App as Mobile App
  participant API as NestJS API
  participant Core as SettlementEngine
  participant DB as PostgreSQL
  participant Obs as App Insights

  U->>App: Add ticket (payer + payees[])
  App->>API: POST /v1/trips/:id/tickets
  API->>DB: BEGIN -> validate members & SUM(ideal_minor) == amount_minor -> INSERT
  API->>DB: SELECT members + trip expenses
  API->>Core: computeSettlement(...)
  Core-->>API: balances + suggested_transfers + is_settled
  API->>DB: UPDATE trips.status -> COMMIT
  API--)Obs: Span (HTTP + SQL timings, no PII)
  API-->>App: 201 { ticket, settlement, trip_status }

  Note over U: Debtor pays creditor directly outside MonPoche
  U->>App: Tap "Record Paid"
  App->>API: POST /v1/trips/:id/repayments
  API->>DB: BEGIN -> INSERT REPAYMENT -> recompute -> status=CLOSED if settled -> COMMIT
  API--)Obs: Span (HTTP + SQL timings, no PII)
  API-->>App: 201 { repayment, settlement, trip_status }
```

---

## 5. Telemetry and Logs (Azure Monitor)

All backend telemetry and logs converge in one Azure Portal workspace (`Southeast Asia`):

- **Application Insights + Log Analytics Workspace:** Workspace-based Application Insights (5 GB/month free ingestion) captures HTTP requests, latency, exceptions, and PostgreSQL dependency timings. Configure a daily ingestion cap (for example: `0.2 GB/day`) to prevent runaway error billing.
- **OpenTelemetry instrumentation:** Load `@azure/monitor-opentelemetry` (`useAzureMonitor()`) in `backend/src/telemetry.ts` via `node --import ./dist/telemetry.js dist/main.js` so ESM hooks register before NestJS, Express, and `pg` are imported. Keep it a no-op locally when `APPLICATIONINSIGHTS_CONNECTION_STRING` is unset.
- **Structured JSON logs:** Enable NestJS built-in `ConsoleLogger({ json: true })` writing to `stdout`. Enable **App Service Logs -> Application Logging** for live **Log stream** viewing and Log Analytics correlation.
- **PostgreSQL diagnostic logs:** Route `PostgreSQLLogs` and server metrics from Azure PostgreSQL Flexible Server to the same Log Analytics Workspace to correlate slow SQL queries with API traces via KQL.
- **Log privacy rule:** Log only operational metadata (`request_id`, `method`, `path`, `status_code`, `duration_ms`, `error_code`). Never log expense titles, amounts, notes, beneficiary names, or member display names.
- **Mobile crash telemetry (deferred):** Add `@sentry/react-native` once TestFlight/APK distribution begins.

---

## 6. Deployment and Security Guardrails

- **Azure App Service (Linux, Node 24):** Set `HOST=0.0.0.0` in Application Settings (App Service injects `PORT`), deploy either via a minimal Node 24 `Dockerfile` or CI build artifact (Azure Oryx does not natively handle `bun.lock` workspaces), and point App Service Health Check to `GET /healthz` (including a `SELECT 1` database check once Postgres is connected).
- **Swagger protection:** Serve `/docs` only when `ENABLE_SWAGGER=true` in non-production environments.
- **Auth placeholder guardrail:** `X-User-Id` fallback to a default user is allowed only when `DEV_AUTH=true`. Production must fail closed (`401`) until real authentication is implemented.
- **Offline limitation (`0.1.0`):** Offline queueing and local SQLite caching are out of scope for `0.1.0`; mobile screens require network connectivity.
