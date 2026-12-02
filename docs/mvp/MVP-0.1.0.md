# MonPoche — MVP 0.1.0

| Field | Value |
|---|---|
| Version | 0.1.0 (MVP scope) |
| Date | 2026-12-02 |
| Status | Draft product scope |
| Related docs | [SRS](../SRS.md), [SAD](../SAD.md), [Database](./database.md), [API](./api.md), [Plan](./plan.md) |

## Overview

MonPoche `0.1.0` focuses on two core features: Personal expense history and peer-to-peer money sharing.

MonPoche is a record-keeping and calculation app only. No money ever moves through MonPoche; all real transfers happen directly between users outside the app (aligned with C-04 and FR-F05-15 in [SRS](../SRS.md)).

This scope narrows the initial milestone compared to [SRS](../SRS.md) v0.8 (which deferred the personal calendar and included multi-user review flows and VietQR). Core financial invariants remain unchanged.

---

## Feature 1: Personal Expense History

Users manually record their own expenditures and browse them by day and month.

- **Manual entry:** Amount (integer minor units, no floating-point math), title, date, optional category, optional beneficiary/payee, and optional note. Users can add, edit, and delete entries.
- **Monthly calendar view:** Monday-first calendar grid with month navigation, monthly total summary, and each day's total displayed on the calendar cell.
- **Daily view:** Selecting a day shows that day's expense list and daily total.
- **Invariant:** The monthly total always equals the sum of all daily totals in that month.

---

## Feature 2: Money Sharing (Bills and Trips)

Users split individual bills or collections of bills ("trips") and track direct peer-to-peer repayments until everyone is made whole.

### Model

- **Unified trip model:** A trip is a named collection of tickets (bills) and participants. A standalone split bill is represented as a 1-ticket trip (`kind = 'SINGLE'`) so calculation and settlement logic exist in one place (per AD-08 in [SAD](../SAD.md)).
- **Ticket entry:** Title, integer amount, date, one payer, optional vendor/beneficiary, and `payees` (`[{ member_id, ideal_minor }]` summing exactly to `amount_minor`, supporting equal, subset, and per-member custom splits).
- **Tech stack:** Strict TypeScript across both workspaces (NestJS in `backend/`, Expo React Native in `frontend/`, Bun workspaces), PostgreSQL, hosted on Azure App Service + Azure Database for PostgreSQL Flexible Server.
- **Schema and API:** Implemented on 4 PostgreSQL tables (`users`, `trips`, `trip_members`, `expenses` with `entry_type IN ('EXPENSE', 'REPAYMENT')` and `payees jsonb`) and `/v1` REST contracts. See [Database](./database.md) and [API](./api.md).

### Delta and Exact Arithmetic

- **Raw delta per participant:** `delta = total_paid - total_share`.
  - Positive (`+`): The participant spent more than their share and is owed money (creditor).
  - Negative (`-`): The participant spent less than their share and owes money (debtor).
- **Exact integer math:** Never use floating-point numbers on the money calculation path (BR-01, AD-06). Accumulate exact fractional shares across bills, round down once at settlement, and have the trip creator (or single-bill payer) absorb the remainder (strictly less than `N` minor units).
- **Zero-sum invariant:** Across all participants in a trip, `sum(deltas) === 0`.

### Make Whole (Direct Peer-to-Peer Settlement)

- **Transfer plan:** Netting pairs debtors directly with creditors to produce at most `N - 1` direct peer-to-peer transfers (for example: `Minh -> Nam: 400.000đ`).
- **External payment:** Debtors pay creditors directly outside MonPoche (bank transfer, cash, or external payment app). MonPoche never holds or routes funds.
- **Recorded repayments:** Direct repayments (`from -> to`, full or partial) are stored as their own ledger entries rather than mutating bill rows. Remaining balance per participant is:

  ```text
  remaining_delta = total_paid - total_share + repayments_sent - repayments_received
  ```

  This preserves exact balances even if a bill is added or edited after partial repayments were already recorded.
- **Settled state:** A trip is settled when every participant's `remaining_delta` is `0`.
- **No double-counting:** Repayments only reduce owed balances; they never create new expense records (BR-06).

---

## Explicit Non-Goals for 0.1.0

Deferred beyond `0.1.0`:

- Stickers, journal layout editing, photo attachments, receipt OCR, voice input, and AI parsing
- 24-hour trip review rounds, missing-report disputes, and read-only guest web links
- VietQR generation and encrypted payout bank accounts
- Push notifications and offline sync queues
- Group funds (F06), shared wallets (F07), budgets and statistics (F08), recaps (F04), and Pro subscriptions

---

## Open Decisions Before Implementation

1. **Auth and collaboration:** Single-user logging (friends added by name, one-tap repayment recording, no login/invites) versus multi-user shared trips (accounts, invites, and two-step debtor-reports / creditor-confirms repayment flow).
2. **Personal versus trip boundary:** Keep personal expense history and trip bills separate in `0.1.0`, or automatically reflect the user's own share from trip bills in personal history.
3. **Locale and currency:** VND integer units only versus multi-currency; Vietnamese UI (per [SRS](../SRS.md)) versus English UI.
