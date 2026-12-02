# MonPoche

Personal and group expense-tracking mobile app for Vietnamese users (VND), built
in a friendly sticker-journal style (referenced as *Dán* in earlier design docs).

MonPoche records expenses, calculates splits, and generates VietQR transfer
details. It does not hold money or execute bank transfers.

## Scope

- **First release (v1):** Trip expense splitting (`F05`) and quick Vietnamese text
  entry (`F02`, such as `35k` or `4tr5`) — create trips, log and split expenses
  (including offline queueing), review and lock trips, settle debts with exact
  integer arithmetic, confirm repayments in two steps, and share a read-only web
  summary for members without the app.
- **Planned later:** Personal sticker journal and calendar, group funds, shared
  wallets, budgets, statistics, and recaps.

See [SRS](./docs/SRS.md), [SAD](./docs/SAD.md), and
[design references](./docs/design/README.md) for full details.

## Structure

- `backend/`: NestJS API.
- `frontend/`: Expo React Native mobile app.
- `docs/`: Requirements, architecture, and design references.

## Start

Requires Bun 1.4+ and Node.js 24+.

```sh
bun install
bun run dev
```

API: `http://127.0.0.1:8787` (`/healthz` for health checks). Expo: Port 8081.
Use Expo Go, Xcode/iOS Simulator, or an Android emulator.

Run separately with `bun run dev:backend` and `bun run dev:mobile`.
For physical-device API access, set `HOST=0.0.0.0` and use your computer's LAN IP
on a trusted network.

## Check

```sh
bun run typecheck
bun run lint:backend
bun run test
bun run check:design
bun run build
```

Mobile builds export JS/assets, not signed native apps.
Starter only: No database, authentication, or mobile API integration yet.
