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

Feature-first layout under `src/`, with pure domain kept next to each feature.
Next.js App Router remains the composition edge (thin pages + Server Actions).

```
src/
  app/                 routes, layouts, pages
  features/
    auth/              username, sign-in/up, clerk user bootstrap
    tables/            create/delete, profile list, create form
    participants/      roster
    fixtures/          fixtures, results, round-robin
    standings/         league/custom grids, custom stats
    marketing/         landing page
  components/          shared UI (Header, Snackbars, i18n, …)
  lib/                 authz, cache readers, action errors, logger
  services/            Prisma client, Clerk→user auth
  types/ constants/ theme/ dictionaries/
```

Each feature typically has `components/`, `actions/`, and `domain/` (Vitest, no
React / Prisma / Clerk).

```
Browser → src/app pages → feature actions → services (Prisma / Clerk)
                              ↘ feature domain (pure policies)
```

## Key design decisions

**Side project, real production user.** Built to learn backend, auth, and deployment as a
front-end engineer — not as a venture product. Quality bar (docs, CI, domain tests)
matters more than ports/adapters for every CRUD call.

**Next as the composition root.** Clerk, Prisma, and caching wire at the Next edge
(layouts, middleware, Server Actions). Features group UI + actions + domain; shared
infra lives in `lib/` / `services/`.

**Domain inside features.** Standings, fixtures, username policy, table identity, and
participant seeding are pure and tested under `src/features/*/domain`. Thin CRUD stays
in feature actions next to Prisma.

**Mutations require ownership.** Clerk authenticates the session; Server Actions that
change tables, fixtures, results, participants, or stats call `assertTableOwner`, which
loads the table from the database and checks `table.userId` against the signed-in user.
Client-supplied owner fields are not trusted. Profile pages stay publicly readable by
design.

**Structured action errors.** Failures go through `lib/logger` (JSON lines) and
`lib/actionErrors` with codes (`UNAUTHORIZED`, `FORBIDDEN`, `VALIDATION`, …) plus a
short `errorId`. Form actions often return `error:<id>` so the UI can show a ref that
matches the server log. No third-party APM yet — host logs are enough for now.

**DB uniqueness where it matters.** `User.username` is unique. A table cannot repeat the
same `userId + name + season + type`. Participant names are unique per table. Fixture
home/away pairs are **not** unique — rematches are allowed for amateur leagues.

**i18n at the route.** Locale is the first path segment (`en` / `el`); dictionaries live
under `src/dictionaries/`.

**Sport column presets.** Football includes draws and points; other presets use a shared
GP/W/L/GF/GA/GD set; custom tables use user-defined metrics.

## License

MIT — see [LICENSE](LICENSE).
