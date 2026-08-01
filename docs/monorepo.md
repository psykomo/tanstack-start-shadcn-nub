# Using this template in an existing pnpm monorepo

This template is a self-contained TanStack Start app with no repo-root
assumptions. Dropping it into a pnpm workspace takes about 15 minutes.

All steps below were verified against nub 0.6.0, shadcn 4.16.1, and a
throwaway `pnpm-workspace.yaml` monorepo.

## How the pieces behave in a workspace

| Piece | In a pnpm monorepo |
|---|---|
| **nub** | Fully workspace-aware: reads `pnpm-workspace.yaml`, links `apps/*` → `packages/*` as real symlinks, resolves workspace imports, and runs scripts with `-r` / `--filter` (pnpm-style) |
| **Lockfile** | Nub writes **`pnpm-lock.yaml` at the workspace root** (it keeps the incumbent format in a pnpm workspace instead of `nub.lock`) — so `pnpm install` and `nub install` interoperate |
| **Node pin** | `.node-version` belongs at the **root** — nub and `nubjs/setup-nub` resolve the project's pin from the workspace root |
| **shadcn** | Native monorepo support: `--monorepo` flag, a dedicated `start-monorepo` template, auto-detection of `pnpm-workspace.yaml`, and a `-c` flag to scope operations |
| **TanStack Start** | A plain Vite app — `apps/web` keeps its own `vite.config.ts`, `tsconfig.json`, routes |

## Option A — template as a single app (simplest)

Target layout:

```
your-monorepo/
├── package.json            # private; "workspaces": ["apps/*", "packages/*"]
├── pnpm-workspace.yaml
├── .node-version           # moved up from the template (24.12.0 or your pin)
├── .gitignore              # node_modules, dist, .tanstack, .env …
├── pnpm-lock.yaml          # created by nub at the root
├── apps/
│   └── web/                # ← template contents live here
│       ├── package.json    #   (rename: "name": "@acme/web")
│       ├── components.json
│       ├── tsconfig.json
│       ├── vite.config.ts
│       ├── src/
│       └── src/components/ui/   # components stay app-local
└── packages/
    └── …                   # future shared packages
```

### Steps

1. **Copy the template** into `apps/web`, excluding repo-specific state:

   ```sh
   mkdir -p apps/web
   # copy everything EXCEPT: .git/, node_modules/, nub.lock (root owns the lockfile)
   ```

2. **Root `package.json`** — declare the workspace:

   ```json
   {
     "name": "your-monorepo",
     "private": true,
     "workspaces": ["apps/*", "packages/*"]
   }
   ```

3. **Root `pnpm-workspace.yaml`**:

   ```yaml
   packages:
     - apps/*
     - packages/*
   ```

4. **Move `.node-version`** (and `.gitignore`) from the app to the root.

5. **Rename the app** — in `apps/web/package.json`, set `"name": "@acme/web"`.
   Its `devEngines.packageManager` should become `"pnpm"` (or be removed —
   in a workspace the root's package manager governs).

6. **Install once, at the root** (nub installs the whole workspace):

   ```sh
   nub install        # or: pnpm install — identical lockfile, full interop
   ```

   Verify the workspace link: `apps/web/node_modules/@acme/ui` → `../../packages/...`

### Daily commands

```sh
nub install                      # root: installs the whole workspace
nub run dev -F @acme/web         # dev server for the app (flags BEFORE the script)
cd apps/web && nub run dev       # equivalent, from the app dir
nub run typecheck -r             # typecheck every workspace package
nub run build -F @acme/web       # build just the app
nub run check -r                 # biome across the workspace
nub ls -r                        # workspace dependency graph
```

## Option B — shared `packages/ui` (shadcn's canonical monorepo)

If you want one component package shared by several apps:

```sh
# at the workspace root — scaffolds packages/ui with components.json + @repo/ui alias
nub dlx -p shadcn@latest shadcn init -t start --monorepo -b base -p nova
```

What you get:

```
packages/ui/           # components, lib/utils.ts, components.json (alias "@repo/ui")
apps/web/              # imports: import { Button } from '@repo/ui'
```

Subsequent component installs go to the shared package:

```sh
nub dlx -p shadcn@latest shadcn add button dialog -c packages/ui   # scope to the ui pkg
```

Notes for Option B:

- The template's own `src/components/ui/*` would live in `packages/ui` instead;
  the app's `src/lib/utils.ts` `cn()` helper moves there too.
- shadcn's non-interactive project detection resolves path aliases through
  `tsconfig-paths`, which needs `baseUrl` + `paths` at the scope it inspects —
  keep the same pattern you already have, just applied at the workspace scope.
- `@/`-style imports in the app become `@repo/ui` imports.

## CI in a monorepo

Root-level workflow — `nubjs/setup-nub` reads the root `.node-version` and
caches nub's store keyed on the root lockfile:

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: nubjs/setup-nub@v0
      - run: nub install            # installs the whole workspace (root lockfile)
      - run: nub run typecheck -r
      - run: nub run check -r
      - run: nub run build -F @acme/web
```

## Gotchas

- **Run workspace commands from the root**, or pass `--filter` — running
  `nub run` inside a package dir runs only that package's script (workspace-aware).
- **`-F` / `-r` flags come before the script name**: `nub run --filter @acme/web dev`
  works; `nub run dev --filter @acme/web` does not.
- **Don't copy `nub.lock` into the app** — in a pnpm workspace the root
  `pnpm-lock.yaml` is the single source of truth.
- **`shadcn add` in a monorepo** — run it from the root and scope with `-c`, or
  it may not find the workspace it should write into.
- **Node engines** — the template's `"engines": { "node": ">=20.19.0" }` stays on
  the app; the root pin decides the actual version.
