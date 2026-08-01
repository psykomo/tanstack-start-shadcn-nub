# TanStack Start + shadcn/ui + Nub

A ready-to-run **TanStack Start** full-stack React template with **shadcn/ui** (Base UI)
components and the **Nub** developer toolkit as the package manager, script runner,
and Node version manager.

## Which branch do you want?

| Branch | What you get | Best for |
|---|---|---|
| **`blank`** (default) | Minimal starter home page — all shadcn components installed but unused | Actually building an app right away |
| **`main`** (this branch) | The full component showcase demo (buttons, cards, tabs, dropdown, dialog) | Learning the stack, seeing every component in action |

GitHub templates copy the **default branch** — new repos start with `blank`.
Want the showcase instead? `git checkout main` after cloning.

This README describes the showcase; the home page doubles as a living example
of every installed component. See the `blank` branch for the stripped starter.

## Which branch do you want?

| Branch | What you get | Best for |
|---|---|---|
| **`blank`** (default) | Minimal starter home page — all shadcn components installed but unused | Actually building an app right away |
| **`main`** | The full component showcase demo (buttons, cards, tabs, dropdown, dialog) | Learning the stack, seeing every component in action |

GitHub templates copy the **default branch** — new repos start with `blank`.
Prefer the demo? After creating your repo:

```sh
git checkout -b main origin/main   # or: git switch main
```

This README describes the blank version; the `main` branch's home page doubles
as a living example of every installed component.

One command installs everything; no `npm`, no `nvm`, no lockfile migration:

```sh
curl -fsSL https://nubjs.com/install.sh | bash   # one-time: install nub
nub install                                       # resolve + link node_modules (nub.lock)
nub run dev                                       # http://localhost:3000
```

> No nub yet? `npm install` works too — `nub.lock` is pnpm-v9-compatible bytes,
> and the project round-trips npm/pnpm/bun lockfiles if you switch.

## Stack

| Layer | Choice |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start/latest) (full-stack React, file-based routing via TanStack Router, server functions) |
| UI | [shadcn/ui](https://ui.shadcn.com) — Base UI flavor (`preset: nova`, lucide icons, Geist font) |
| Styling | Tailwind CSS v4 |
| Linting | Biome |
| Package manager / runner / Node manager | [Nub](https://nubjs.com) |

## Quickstart

```sh
nub install        # install dependencies (creates nub.lock in pnpm v9 format)
nub run dev        # dev server on :3000 (vite, HMR)
nub run typecheck  # tsc --noEmit
nub run build      # production build to dist/
nub run check      # biome lint + format check
```

## What's included

- **TanStack Start** — routes in `src/routes/` (`index`, `about`, `__root`),
  `src/router.tsx`, generated `routeTree.gen.ts` (run `nub run generate-routes` after adding routes)
- **shadcn/ui components** (already installed, fully typed):
  `button`, `card`, `badge`, `input`, `label`, `avatar`, `tabs`,
  `dropdown-menu`, `dialog`, `separator` — plus `cn()` in `src/lib/utils.ts`
- **Home page** (`src/routes/index.tsx`) demonstrating every component
- **`.node-version`** pin — Nub provisions the exact Node from nodejs.org
  (SHA-256 verified, cached in `~/.cache/nub/node`) when it isn't installed
- **CI** (`.github/workflows/ci.yml`) — `nubjs/setup-nub` replaces
  `actions/setup-node`: installs nub, provisions pinned Node, caches nub's store
- **Biome** config for lint/format

## Adding components

```sh
nub dlx -p shadcn@latest shadcn add button card dialog
```

Run it after `nub install` — the CLI fetches components into `src/components/ui/`
and updates `package.json` + `components.json`. Then run `nub install` once more
to sync the lockfile through nub.

## Project structure

```
src/
  components/
    ui/          # shadcn components (Base UI)
    Header.tsx   # app shell header
    Footer.tsx
  lib/utils.ts   # cn() helper
  routes/        # file-based routing (index.tsx, about.tsx, __root.tsx)
  router.tsx
  routeTree.gen.ts
  styles.css     # Tailwind v4 + shadcn theme variables
components.json  # shadcn configuration
nub.lock         # lockfile (pnpm v9 format)
.node-version    # pinned Node, auto-provisioned by nub
```

## Nub notes & known behaviors

- **`baseUrl` + `ignoreDeprecations`** are in `tsconfig.json` because shadcn's
  project detection resolves aliases via `tsconfig-paths`; TS7 (Go) removes
  `baseUrl` — on upgrade, drop both and rely on `paths` alone.
- **`NODE_ENV` in `.env` is ignored by Nub by design** (dotenv/Next/Vite parity).
- **`devEngines.packageManager: nub`** declares Nub as the project's package
  manager. npm tolerates it with a warning; other tools infer nub from `nub.lock`.
- Nub mirrors the incumbent package manager: drop in `package-lock.json` /
  `pnpm-lock.yaml` / `bun.lock` and `nub install` switches modes automatically.
- Base UI components use `render={<Button />}` composition (not Radix `asChild`),
  and `DropdownMenuLabel` must live inside `DropdownMenuGroup`.

## Requirements

- macOS (arm64/x64), Linux (x64/arm64), or Windows (x64)
- Nub 0.6.0+, which orchestrates your installed Node (≥ 18.19; pinned 24.x here)

## License

MIT
