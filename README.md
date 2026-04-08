# Event Replay Simulator

TypeScript simulator for rebuilding state from historical event streams with replay controls and consistency checks.

## Why This Exists

Represents the sort of recovery and migration tooling distributed systems teams use when replaying historical traffic.

## What This Demonstrates

- stream replay semantics and ordering sensitivity
- state-rebuild workflows with deterministic verification
- domain logic that feels like internal platform tooling

## Architecture

1. event streams are loaded in replay order
1. handlers rebuild aggregate state while tracking replay decisions
1. outputs summarize consistency and replay health

## Run It

```bash
npm test
npm run build
```

## Verification

Use `npm test` and `npm run build` before pushing changes.
