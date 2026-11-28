# Stats Manager

Create and manage league / tournament tables — participants, fixtures, results, and
standings — with sport presets (football, basketball, volleyball, tennis) or custom
metrics. English and Greek UI. Auth via Clerk; data via Postgres + Prisma.

**Live:** https://stats-manager.com

## How to run

Prerequisites: [Bun](https://bun.sh) (lockfile is `bun.lock`) and Node from [`.nvmrc`](.nvmrc).
You also need a Postgres database and a [Clerk](https://clerk.com) application.

```bash
bun install
cp .env.example .env.local   # fill in Clerk + DATABASE_URL / DIRECT_URL
bun run push:dev             # prisma db push against .env.local
bun run dev                  # http://localhost:3000
```

Never commit real `.env` / `.env.local` values. `.env*` is gitignored; only
[`.env.example`](.env.example) is tracked.

| Script                 | Description                           |
| ---------------------- | ------------------------------------- |
| `bun run dev`          | Next.js dev server                    |
| `bun run build`        | Production build                      |
| `bun run start`        | Serve the production build            |
| `bun run lint`         | ESLint                                |
| `bun run format`       | Format with Prettier                  |
| `bun run format:check` | Check formatting (used in CI)         |
| `bun run test`         | Unit tests (Vitest)                   |
| `bun run test:watch`   | Re-run tests on change                |
| `bun run push:dev`     | Prisma db push using `.env.local`     |
| `bun run push:prod`    | Prisma db push using `.env` (careful) |

CI (GitHub Actions) runs `format:check`, lint, test, and build on `main` and pull requests.

## Architecture

Next.js App Router is the composition edge: routes under `app/[lang]/`, Server Actions
under `app/actions/`, UI under `app/components/`, Prisma access under `utils/`.

Pure domain logic (no React / Prisma) lives under `domain/` so it can be unit-tested:

```
domain/standings/   getUpdatedStats, getColumnValue
domain/fixtures/    generateRoundRobinFixtures
```

Existing call sites still import through thin re-exports (`utils/stats`,
`utils/columns`, `CreateFixturesAuto.service`) to keep churn low.

```
Browser → App Router pages → Server Actions → Prisma / Clerk
                              ↘ domain (standings, fixtures)
```

## Key design decisions

**Side project, real production user.** Built to learn backend, auth, and deployment as a
front-end engineer — not as a venture product. Quality bar (docs, CI, a few domain tests)
matters more than a full clean-architecture rewrite.

**Next as the composition root.** Unlike a Vite SPA with an explicit composition root and
ports, this app wires Clerk, Prisma, and caching at the Next edge (layouts, middleware,
Server Actions). Forcing `domain / application / infrastructure / presentation` folders
onto every screen would be cargo-cult for mostly-CRUD flows.

**Extract domain where rules are non-trivial.** Standings math after a result and
round-robin fixture generation are pure and tested. Thin CRUD around participants /
tables stays next to Prisma.

**Mutations require ownership.** Clerk authenticates the session; Server Actions that
change tables, fixtures, results, participants, or stats call `assertTableOwner`, which
loads the table from the database and checks `table.userId` against the signed-in user.
Client-supplied owner fields are not trusted. Profile pages stay publicly readable by
design.

**Structured action errors.** Failures go through `utils/logger` (JSON lines) and
`utils/actionErrors` with codes (`UNAUTHORIZED`, `FORBIDDEN`, `VALIDATION`, …) plus a
short `errorId`. Form actions often return `error:<id>` so the UI can show a ref that
matches the server log. No third-party APM yet — Vercel/host logs are enough for now.

**DB uniqueness where it matters.** `User.username` is unique. A table cannot repeat the
same `userId + name + season + type`. Participant names are unique per table. Fixture
home/away pairs are **not** unique — rematches are allowed for amateur leagues.

**i18n at the route.** Locale is the first path segment (`en` / `el`); dictionaries live
under `dictionaries/`.

**Sport column presets.** Football includes draws and points; other presets use a shared
GP/W/L/GF/GA/GD set; custom tables use user-defined metrics.

## License

MIT — see [LICENSE](LICENSE).
