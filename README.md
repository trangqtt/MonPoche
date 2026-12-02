# MonPoche

Bun monorepo with a NestJS backend and an Expo React Native mobile app.

## Structure

- `backend/`: NestJS API.
- `frontend/`: Expo mobile app.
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
