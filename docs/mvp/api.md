# MonPoche — Backend API Contracts (MVP 0.1.0)

| Field | Value |
|---|---|
| Version | 0.1.0 |
| Date | 2026-12-02 |
| Base path | `/v1` (plus `GET /healthz`) |
| Related docs | [MVP 0.1.0](./MVP-0.1.0.md), [Database](./database.md), [Plan](./plan.md), [SAD](../SAD.md) |

## Conventions

- **Format:** UTF-8 JSON with `snake_case` field names.
- **Money:** Safe integer minor units (`amount_minor`, `ideal_minor`, `total_minor`, deltas). Write payloads require positive integers (`> 0` for `amount_minor`; `>= 0` for `ideal_minor`). Floating-point numbers are rejected.
- **Dates:** `YYYY-MM-DD` for calendar dates (`spent_on`, `start_date`, `end_date`), `YYYY-MM` for monthly queries (`month`), and UTC ISO-8601 for `created_at` and `updated_at`.
- **Auth placeholder (`0.1.0` only):** `X-User-Id: <uuid>` header identifies the active user in local/MVP development (falling back to a seeded default user when omitted in dev mode). Do not expose unauthenticated `X-User-Id` trust to the public internet; replace with real authentication before public deployment.
- **Error envelope:**

```json
{
  "error": {
    "code": "PAYEES_SUM_MISMATCH",
    "message": "Sum of payees ideal_minor must equal amount_minor.",
    "details": {
      "amount_minor": 500000,
      "payees_sum_minor": 450000
    }
  }
}
```

---

## Health Check

- **`GET /healthz`** (`200`): Returns `{"status": "ok"}`. Used for local checks and Azure App Service health probes.

---

## Feature 1: Personal Expense History (`/v1/expenses`)

Operates on `expenses` rows where `trip_id IS NULL`.

### Data Shape: `PersonalExpense`

```json
{
  "id": "8e1d2a7e-7a5b-4a38-8d2e-91c2a0d3f101",
  "title": "Coffee",
  "amount_minor": 45000,
  "currency": "VND",
  "category": "food",
  "beneficiary": "Highlands",
  "spent_on": "2026-12-02",
  "note": "Morning iced coffee",
  "created_at": "2026-12-02T07:30:00.000Z",
  "updated_at": "2026-12-02T07:30:00.000Z"
}
```

### Endpoints

| Method | Path | Status | Purpose |
|---|---|---|---|
| `POST` | `/v1/expenses` | `201` | Create a personal expense |
| `PATCH` | `/v1/expenses/:id` | `200` | Edit a personal expense |
| `DELETE` | `/v1/expenses/:id` | `204` | Delete a personal expense |
| `GET` | `/v1/expenses/calendar?month=YYYY-MM` | `200` | Get monthly total and per-day totals for calendar cells |
| `GET` | `/v1/expenses?date=YYYY-MM-DD` | `200` | Get expenses and total for a single day (also supports `?month=YYYY-MM`) |

### Request and Response Details

**`POST /v1/expenses`**

Request body:

```json
{
  "title": "Coffee",
  "amount_minor": 45000,
  "currency": "VND",
  "category": "food",
  "beneficiary": "Highlands",
  "spent_on": "2026-12-02",
  "note": "Morning iced coffee"
}
```

Optional fields: `currency` (defaults to `"VND"`), `category`, `beneficiary`, `note`. Returns `PersonalExpense`.

**`PATCH /v1/expenses/:id`**

Request body accepts any subset of `title`, `amount_minor`, `category`, `beneficiary`, `spent_on`, `note`. Returns updated `PersonalExpense`.

**`GET /v1/expenses/calendar?month=YYYY-MM`**

Response:

```json
{
  "month": "2026-12",
  "currency": "VND",
  "total_minor": 145000,
  "days": [
    { "date": "2026-12-01", "total_minor": 100000, "count": 2 },
    { "date": "2026-12-02", "total_minor": 45000, "count": 1 }
  ]
}
```

**`GET /v1/expenses?date=YYYY-MM-DD`** *(or `?month=YYYY-MM`)*

Response:

```json
{
  "date": "2026-12-02",
  "total_minor": 45000,
  "items": [
    {
      "id": "8e1d2a7e-7a5b-4a38-8d2e-91c2a0d3f101",
      "title": "Coffee",
      "amount_minor": 45000,
      "currency": "VND",
      "category": "food",
      "beneficiary": "Highlands",
      "spent_on": "2026-12-02",
      "note": "Morning iced coffee",
      "created_at": "2026-12-02T07:30:00.000Z",
      "updated_at": "2026-12-02T07:30:00.000Z"
    }
  ]
}
```

---

## Feature 2: Money Sharing — Trips, Tickets, and Repayments (`/v1/trips`)

Operates on `trips`, `trip_members`, and `expenses` rows where `trip_id IS NOT NULL`.

### Endpoints

| Method | Path | Status | Purpose |
|---|---|---|---|
| `POST` | `/v1/trips` | `201` | Create a trip (`TRIP`) or standalone split ticket (`SINGLE`) |
| `GET` | `/v1/trips?status=OPEN\|CLOSED` | `200` | List trips with summary totals |
| `GET` | `/v1/trips/:tripId` | `200` | Fetch full trip detail, tickets, repayments, and computed settlement |
| `PATCH` | `/v1/trips/:tripId` | `200` | Update trip `name`, `start_date`, or `end_date` |
| `DELETE` | `/v1/trips/:tripId` | `204` | Delete trip and all its tickets and repayments |
| `POST` | `/v1/trips/:tripId/members` | `201` | Add a participant to the trip |
| `DELETE` | `/v1/trips/:tripId/members/:memberId` | `204` | Remove an unused participant from the trip |
| `POST` | `/v1/trips/:tripId/tickets` | `201` | Add a split ticket to the trip |
| `PATCH` | `/v1/trips/:tripId/tickets/:ticketId` | `200` | Edit a split ticket |
| `DELETE` | `/v1/trips/:tripId/tickets/:ticketId` | `200` | Delete a split ticket |
| `POST` | `/v1/trips/:tripId/repayments` | `201` | Record a direct peer-to-peer repayment |
| `DELETE` | `/v1/trips/:tripId/repayments/:repaymentId` | `200` | Undo a recorded repayment |

### Request and Response Details

**`POST /v1/trips`**

Request body:

```json
{
  "kind": "TRIP",
  "name": "Da Lat 3 days",
  "currency": "VND",
  "start_date": "2026-12-10",
  "end_date": "2026-12-12",
  "members": [
    { "display_name": "Nam", "is_owner": true },
    { "display_name": "An" },
    { "display_name": "Minh" }
  ],
  "initial_ticket": null
}
```

- Exactly one member must have `is_owner: true` (defaults to the first member if omitted).
- Optional `initial_ticket` lets `kind: "SINGLE"` create a standalone split bill in one request:

```json
{
  "title": "Dinner",
  "amount_minor": 600000,
  "payer_index": 0,
  "beneficiary": "Quan Lau",
  "category": "food",
  "spent_on": "2026-12-10",
  "note": null,
  "payees": [
    { "member_index": 0, "ideal_minor": 200000 },
    { "member_index": 1, "ideal_minor": 200000 },
    { "member_index": 2, "ideal_minor": 200000 }
  ]
}
```

Returns `TripDetail`.

**`GET /v1/trips?status=OPEN|CLOSED`**

Response:

```json
{
  "items": [
    {
      "id": "3c2a1b4f-1111-4222-8333-444455556666",
      "kind": "TRIP",
      "name": "Da Lat 3 days",
      "currency": "VND",
      "status": "OPEN",
      "start_date": "2026-12-10",
      "end_date": "2026-12-12",
      "member_count": 3,
      "total_spent_minor": 600000,
      "updated_at": "2026-12-10T12:00:00.000Z"
    }
  ]
}
```

**`GET /v1/trips/:tripId`**

Returns full `TripDetail` in a single request to avoid client waterfalls:

```json
{
  "trip": {
    "id": "3c2a1b4f-1111-4222-8333-444455556666",
    "kind": "TRIP",
    "name": "Da Lat 3 days",
    "currency": "VND",
    "status": "OPEN",
    "start_date": "2026-12-10",
    "end_date": "2026-12-12",
    "created_at": "2026-12-10T10:00:00.000Z",
    "updated_at": "2026-12-10T12:00:00.000Z"
  },
  "members": [
    { "id": "m1", "display_name": "Nam", "is_owner": true, "user_id": "u1" },
    { "id": "m2", "display_name": "An", "is_owner": false, "user_id": null },
    { "id": "m3", "display_name": "Minh", "is_owner": false, "user_id": null }
  ],
  "tickets": [
    {
      "id": "t1",
      "title": "Dinner",
      "amount_minor": 600000,
      "payer_member_id": "m1",
      "beneficiary": "Quan Lau",
      "category": "food",
      "payees": [
        { "member_id": "m1", "ideal_minor": 200000 },
        { "member_id": "m2", "ideal_minor": 200000 },
        { "member_id": "m3", "ideal_minor": 200000 }
      ],
      "spent_on": "2026-12-10",
      "note": null,
      "created_at": "2026-12-10T12:00:00.000Z",
      "updated_at": "2026-12-10T12:00:00.000Z"
    }
  ],
  "repayments": [
    {
      "id": "r1",
      "payer_member_id": "m2",
      "beneficiary_member_id": "m1",
      "amount_minor": 200000,
      "spent_on": "2026-12-12",
      "note": "Bank transfer",
      "created_at": "2026-12-12T08:00:00.000Z"
    }
  ],
  "settlement": {
    "total_spent_minor": 600000,
    "is_settled": false,
    "balances": [
      {
        "member_id": "m1",
        "display_name": "Nam",
        "actual_minor": 600000,
        "ideal_minor": 200000,
        "repayments_sent_minor": 0,
        "repayments_received_minor": 200000,
        "raw_delta_minor": 400000,
        "remaining_delta_minor": 200000
      },
      {
        "member_id": "m2",
        "display_name": "An",
        "actual_minor": 0,
        "ideal_minor": 200000,
        "repayments_sent_minor": 200000,
        "repayments_received_minor": 0,
        "raw_delta_minor": -200000,
        "remaining_delta_minor": 0
      },
      {
        "member_id": "m3",
        "display_name": "Minh",
        "actual_minor": 0,
        "ideal_minor": 200000,
        "repayments_sent_minor": 0,
        "repayments_received_minor": 0,
        "raw_delta_minor": -200000,
        "remaining_delta_minor": -200000
      }
    ],
    "suggested_transfers": [
      { "from_member_id": "m3", "to_member_id": "m1", "amount_minor": 200000 }
    ]
  }
}
```

**`POST /v1/trips/:tripId/members`**

Request body: `{ "display_name": "Linh", "user_id": null }`. Returns created `TripMember`.

**`DELETE /v1/trips/:tripId/members/:memberId`**

Deletes the member and returns `204`. Rejects with `409 MEMBER_IN_USE` if the member is referenced as `payer_member_id`, `beneficiary_member_id`, or inside any `payees[]` array.

**`POST /v1/trips/:tripId/tickets`**

Request body:

```json
{
  "title": "Gas",
  "amount_minor": 300000,
  "payer_member_id": "m2",
  "beneficiary": "Petrolimex",
  "category": "transport",
  "spent_on": "2026-12-11",
  "note": null,
  "payees": [
    { "member_id": "m1", "ideal_minor": 100000 },
    { "member_id": "m2", "ideal_minor": 100000 },
    { "member_id": "m3", "ideal_minor": 100000 }
  ]
}
```

Returns `{ "ticket": ..., "settlement": ..., "trip_status": "OPEN" | "CLOSED" }`.

**`PATCH /v1/trips/:tripId/tickets/:ticketId`**

Request body accepts any subset of ticket fields (`title`, `amount_minor`, `payer_member_id`, `beneficiary`, `category`, `spent_on`, `note`, `payees`). If `amount_minor` or `payees` changes, validates `SUM(payees.ideal_minor) === amount_minor`. Returns `{ "ticket": ..., "settlement": ..., "trip_status": "OPEN" | "CLOSED" }`.

**`DELETE /v1/trips/:tripId/tickets/:ticketId`**

Deletes the ticket and returns `{ "settlement": ..., "trip_status": "OPEN" | "CLOSED" }`.

**`POST /v1/trips/:tripId/repayments`**

Records a direct peer-to-peer payment made outside MonPoche. Request body:

```json
{
  "payer_member_id": "m3",
  "beneficiary_member_id": "m1",
  "amount_minor": 200000,
  "spent_on": "2026-12-12",
  "note": "Cash"
}
```

Returns `{ "repayment": ..., "settlement": ..., "trip_status": "OPEN" | "CLOSED" }`.

**`DELETE /v1/trips/:tripId/repayments/:repaymentId`**

Deletes the repayment and returns `{ "settlement": ..., "trip_status": "OPEN" | "CLOSED" }`.

### Automatic `trip_status` Synchronization

After any ticket or repayment mutation (`POST`, `PATCH`, `DELETE`):

- If the trip has at least one `EXPENSE` ticket and every member's `remaining_delta_minor === 0`, set `trips.status = 'CLOSED'`.
- Otherwise, set `trips.status = 'OPEN'`.

---

## Error Codes

| HTTP Status | `error.code` | Condition |
|---|---|---|
| `400` | `VALIDATION_FAILED` | Missing/invalid fields, non-integer or `<= 0` `amount_minor`, invalid date format, duplicate `member_id` in `payees`, or `payer_member_id === beneficiary_member_id` |
| `400` | `PAYEES_SUM_MISMATCH` | `SUM(payees.ideal_minor) !== amount_minor` |
| `404` | `NOT_FOUND` | Resource does not exist or does not belong to caller |
| `409` | `MEMBER_IN_USE` | Attempted to delete a member referenced in a ticket or repayment |
| `409` | `SINGLE_TRIP_LIMIT` | Attempted to add a second ticket to a `kind = 'SINGLE'` trip |
