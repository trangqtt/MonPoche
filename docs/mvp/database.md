# MonPoche — Database Design (MVP 0.1.0)

| Field | Value |
|---|---|
| Version | 0.1.0 |
| Date | 2026-12-02 |
| Database | PostgreSQL |
| Related docs | [MVP 0.1.0](./MVP-0.1.0.md), [Plan](./plan.md), [SAD](../SAD.md) |

## Overview

The `0.1.0` schema uses 4 PostgreSQL tables to cover both MVP features:

- **Feature 1 (Personal Expense History):** Uses `users` and `expenses` (`trip_id IS NULL`).
- **Feature 2 (Money Sharing — Tickets and Trips):** Uses `users`, `trips`, `trip_members`, and `expenses` (`trip_id IS NOT NULL`).

Design principles:

- **Exact integer money:** All amounts use `bigint` minor units (`amount_minor`, default `VND`). No floating-point types appear on the money path.
- **Timezone-safe calendar dates:** Expense dates use SQL `date` (`spent_on`) so daily and monthly calendar totals never shift across timezones.
- **Unified ledger (`expenses`):** Personal expenses, trip tickets, and direct peer-to-peer repayments share one table with strict `CHECK` constraints separating the three shapes.
- **Embedded ticket payees:** Each split ticket stores per-member expected amounts in `expenses.payees` (`jsonb`), matching the Ticket/Event model in [plan.md](./plan.md) without a separate join table.
- **Computed balances:** Member deltas (`Actual - Ideal`) and suggested peer-to-peer transfers are computed on read rather than cached, preventing stale balances after edits or cross-ticket netting.

---

## Tables

### 1. `users` *(Shared)*

Minimal account/owner anchor. Supports single-user ownership in `0.1.0` and future authentication.

- `id` (`uuid`, PK)
- `display_name` (`text`, NOT NULL)
- `created_at` (`timestamptz`, NOT NULL)

### 2. `trips` *(Feature 2: Trip/Event or Standalone Split Ticket)*

Groups split tickets together. A standalone split bill is stored as a `SINGLE` trip with one `EXPENSE` row so both share identical settlement logic.

- `id` (`uuid`, PK)
- `kind` (`text`, NOT NULL) — `'TRIP'` or `'SINGLE'`
- `name` (`text`, NOT NULL)
- `currency` (`char(3)`, NOT NULL, default `'VND'`)
- `status` (`text`, NOT NULL) — `'OPEN'` or `'CLOSED'`
- `owner_user_id` (`uuid`, NOT NULL, FK -> `users(id)`)
- `start_date` (`date`, nullable)
- `end_date` (`date`, nullable)
- `created_at` (`timestamptz`, NOT NULL)
- `updated_at` (`timestamptz`, NOT NULL)

### 3. `trip_members` *(Feature 2: Participants)*

Participants belonging to a trip or standalone ticket. Friends without accounts have `user_id IS NULL`.

- `id` (`uuid`, PK)
- `trip_id` (`uuid`, NOT NULL, FK -> `trips(id)` ON DELETE CASCADE)
- `user_id` (`uuid`, nullable, FK -> `users(id)`)
- `display_name` (`text`, NOT NULL)
- `is_owner` (`boolean`, NOT NULL, default `false`)
- `created_at` (`timestamptz`, NOT NULL)
- Constraints: `UNIQUE (trip_id, id)` for composite foreign keys; unique partial index enforcing one owner per trip; unique partial index on `(trip_id, user_id)` when `user_id IS NOT NULL`.

### 4. `expenses` *(Feature 1 and Feature 2)*

Stores personal expenses, trip/split tickets, and direct peer-to-peer repayments.

- `id` (`uuid`, PK)
- `user_id` (`uuid`, NOT NULL, FK -> `users(id)`) — entry creator/owner
- `trip_id` (`uuid`, nullable, FK -> `trips(id)` ON DELETE CASCADE)
- `entry_type` (`text`, NOT NULL) — `'EXPENSE'` or `'REPAYMENT'`
- `payer_member_id` (`uuid`, nullable, FK -> `trip_members(trip_id, id)`)
- `beneficiary_member_id` (`uuid`, nullable, FK -> `trip_members(trip_id, id)`)
- `beneficiary` (`text`, nullable) — free-text payee, merchant, or recipient (for example: `"Highlands"`, `"Mom"`)
- `title` (`text`, NOT NULL)
- `amount_minor` (`bigint`, NOT NULL, `> 0`)
- `currency` (`char(3)`, NOT NULL, default `'VND'`)
- `category` (`text`, nullable)
- `payees` (`jsonb`, nullable) — array of `{"member_id": "<uuid>", "ideal_minor": <int>}` for split tickets
- `spent_on` (`date`, NOT NULL)
- `note` (`text`, nullable)
- `created_at` (`timestamptz`, NOT NULL)
- `updated_at` (`timestamptz`, NOT NULL)

### The 3 Valid Row Shapes in `expenses`

1. **Personal expense (Feature 1):** `trip_id IS NULL`, `entry_type = 'EXPENSE'`, `payer_member_id IS NULL`, `beneficiary_member_id IS NULL`, `payees IS NULL`, optional `beneficiary`.
2. **Trip or split ticket (Feature 2):** `trip_id IS NOT NULL`, `entry_type = 'EXPENSE'`, `payer_member_id IS NOT NULL`, `beneficiary_member_id IS NULL`, `payees` is a JSON array whose `ideal_minor` values sum to `amount_minor`.
3. **Direct P2P repayment (Feature 2):** `trip_id IS NOT NULL`, `entry_type = 'REPAYMENT'`, `payer_member_id IS NOT NULL` (debtor), `beneficiary_member_id IS NOT NULL` (creditor), `beneficiary_member_id <> payer_member_id`, `payees IS NULL`.

---

## PostgreSQL DDL

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY,
  display_name text NOT NULL,
  created_at timestamptz NOT NULL
);

CREATE TABLE trips (
  id uuid PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('TRIP', 'SINGLE')),
  name text NOT NULL,
  currency char(3) NOT NULL DEFAULT 'VND',
  status text NOT NULL CHECK (status IN ('OPEN', 'CLOSED')),
  owner_user_id uuid NOT NULL REFERENCES users(id),
  start_date date,
  end_date date,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL
);

CREATE TABLE trip_members (
  id uuid PRIMARY KEY,
  trip_id uuid NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  user_id uuid REFERENCES users(id),
  display_name text NOT NULL,
  is_owner boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL,
  UNIQUE (trip_id, id)
);

CREATE UNIQUE INDEX uq_trip_owner
  ON trip_members (trip_id) WHERE is_owner = true;

CREATE UNIQUE INDEX uq_trip_user
  ON trip_members (trip_id, user_id) WHERE user_id IS NOT NULL;

CREATE TABLE expenses (
  id uuid PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id),
  trip_id uuid REFERENCES trips(id) ON DELETE CASCADE,
  entry_type text NOT NULL CHECK (entry_type IN ('EXPENSE', 'REPAYMENT')),
  payer_member_id uuid,
  beneficiary_member_id uuid,
  beneficiary text,
  title text NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor > 0),
  currency char(3) NOT NULL DEFAULT 'VND',
  category text,
  payees jsonb,
  spent_on date NOT NULL,
  note text,
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  FOREIGN KEY (trip_id, payer_member_id) REFERENCES trip_members(trip_id, id),
  FOREIGN KEY (trip_id, beneficiary_member_id) REFERENCES trip_members(trip_id, id),
  CHECK (
    (
      trip_id IS NULL
      AND entry_type = 'EXPENSE'
      AND payer_member_id IS NULL
      AND beneficiary_member_id IS NULL
      AND payees IS NULL
    )
    OR (
      trip_id IS NOT NULL
      AND entry_type = 'EXPENSE'
      AND payer_member_id IS NOT NULL
      AND beneficiary_member_id IS NULL
      AND jsonb_typeof(payees) = 'array'
    )
    OR (
      trip_id IS NOT NULL
      AND entry_type = 'REPAYMENT'
      AND payer_member_id IS NOT NULL
      AND beneficiary_member_id IS NOT NULL
      AND beneficiary_member_id <> payer_member_id
      AND payees IS NULL
    )
  )
);

CREATE INDEX idx_expenses_personal_calendar
  ON expenses (user_id, spent_on) WHERE trip_id IS NULL;

CREATE INDEX idx_expenses_trip
  ON expenses (trip_id, spent_on) WHERE trip_id IS NOT NULL;
```

---

## Application-Level Transaction Invariants

Enforce these in the backend write transaction (PostgreSQL cannot attach foreign keys inside `jsonb` or validate cross-row aggregates without triggers):

1. **Ticket `payees` validation:** Non-empty array; every `member_id` belongs to the same `trip_id`; no duplicate `member_id` entries; every `ideal_minor` is a safe integer `>= 0`; `SUM(ideal_minor) === amount_minor`.
2. **Standalone ticket cardinality:** When `trips.kind = 'SINGLE'`, allow at most one row with `entry_type = 'EXPENSE'` (any number of `REPAYMENT` rows allowed).
3. **Member deletion guard:** Reject deleting a `trip_members` row if its `id` appears inside any `expenses.payees` array for that trip (payer and repayment beneficiary references are already blocked by SQL foreign keys).
4. **Spending query filter:** Queries calculating total trip spending or personal spending must always filter `entry_type = 'EXPENSE'` so repayments never inflate expense totals.

---

## Computed Read Models (Not Stored in SQL)

### Feature 1: Monthly and Daily Calendar

Query `expenses` where `user_id = $1 AND trip_id IS NULL AND spent_on >= $monthStart AND spent_on < $nextMonthStart`:

- **Monthly total:** `SUM(amount_minor)` across the month.
- **Daily cells:** Group by `spent_on` -> `{ date, total_minor, count }`.
- **Day detail:** Ordered list of expenses for a single `spent_on` date plus daily total.

### Feature 2: Trip Balances and Make-Whole Transfers

Given all `trip_members` and `expenses` for a `trip_id`, compute per member `m`:

- `actual_minor`: `SUM(amount_minor)` of `EXPENSE` rows where `payer_member_id = m`.
- `ideal_minor`: `SUM(payee.ideal_minor)` across all `EXPENSE` rows where `payee.member_id = m`.
- `repayments_sent_minor`: `SUM(amount_minor)` of `REPAYMENT` rows where `payer_member_id = m`.
- `repayments_received_minor`: `SUM(amount_minor)` of `REPAYMENT` rows where `beneficiary_member_id = m`.
- `raw_delta_minor`: `actual_minor - ideal_minor` (positive = owed money, negative = owes money).
- `remaining_delta_minor`: `actual_minor - ideal_minor + repayments_sent_minor - repayments_received_minor`.

Invariants and settlement:

- `SUM(raw_delta_minor) === 0` and `SUM(remaining_delta_minor) === 0`.
- **Suggested transfers:** Greedy matching of debtors (`remaining_delta_minor < 0`) to creditors (`remaining_delta_minor > 0`) produces at most `N - 1` direct peer-to-peer transfers (`from_member_id -> to_member_id: amount_minor`).
- **Closed state:** A trip is settled (`status = 'CLOSED'`) when every member's `remaining_delta_minor` is `0`.
