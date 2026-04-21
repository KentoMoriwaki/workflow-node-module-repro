# workflow-node-module-repro

Minimal reproduction for a suspected `@vercel/workflow` / `workflow-node-module-error` false positive.

## Shape

- `workflows/example.ts`
  - `"use workflow"`
  - imports only the pure export `isSupportedValue()` from `lib/shared.ts`
- `workflows/steps.ts`
  - `"use step"`
  - imports the Node-using export `readFixtureFile()` from `lib/shared.ts`
- `lib/shared.ts`
  - contains both:
    - pure export: `isSupportedValue()`
    - Node export: `readFixtureFile()` using `node:path` and `node:fs/promises`

## Expectation

The Node-only code path should remain step-only, because the workflow only uses the pure export.

## Actual

`pnpm build` fails with:

- `You are attempting to use "node:fs/promises" which is a Node.js module`
- `You are attempting to use "node:path" which is a Node.js module`

and points at `lib/shared.ts`.

## Run

```bash
pnpm install --ignore-workspace
pnpm build
```
