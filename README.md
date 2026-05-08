# Executive Sales Dashboard — Palvi

## Run locally

```bash
pnpm install
pnpm dev
```

Requires Node 18+ and pnpm. Place `metrics.json` in `/public`.

---

## Technical decisions

**Why fp-ts + ts-pattern instead of plain TypeScript utilities**
The domain layer is pure functions with no side effects. `Option` replaces `null` returns so absent metrics (days with no leads) are structurally impossible to ignore. `Either` wraps the JSON parse so errors are values, not exceptions. `match(...).exhaustive()` on union types means the compiler rejects a build if a new severity or direction variant is added without updating every branch — no silent regressions.

**Why a domain/ layer with no React imports**
All business logic lives in `src/domain/` (scoring, funnel analysis, alert detection, trend windows). Hooks in `src/hooks/` are the only bridge to React state and `useMemo`. Components only receive typed props and render. This means every domain function is testable with a plain function call — no rendering, no mocks.

**Why thresholds are explicit constants, not derived from metadata.direction**
The JSON ships `direction` per metric in `metadata.metrics`. I chose to mirror those values in `domain/health/thresholds.ts` alongside the absolute thresholds (e.g. >45min = critical for response time) because the JSON only tells you the direction, not the cutoffs. Keeping both in one place makes the scoring logic self-contained and auditable.

**Why a single `metrics.json` fetch, not per-dataset requests**
All four datasets load once. Switching A→B→C→D is instant and requires no network round-trip. With 365 days × 11 fields × 4 datasets the payload is small enough that this is the right tradeoff.

---

## Second iteration

**Read `direction` from `metadata.metrics` at runtime** — currently the direction is hardcoded in `thresholds.ts`. It should be derived from the JSON so adding a new metric doesn't require a code change.

**Test coverage on the domain layer** — the architecture is fully set up for it (pure functions, Vitest configured) but the tests were not written within the time budget. The domain layer is the highest-value target: `scoreMetric`, `detectBottleneck`, `detectAlerts` each have clear inputs and expected outputs.

---

## Dataset comparison

| Dataset | A | B | C | D |
| --- | --- | --- | --- | --- |
| **Profile** | Clogged pipeline | Clean, conservative | Best overall | Speed problem |
| **Win Rate 30d** | 31.2% 🟢 | 26.5% 🟢 | 39.6% 🟢 | 27.1% 🟢 |
| **Response Time** | 32m 🟢 | 33m 🟢 | 33m 🟢 | 41m 🟡 |
| **Stale Deals** | 180 🔴 | 87 🔴 | 84 🔴 | 87 🔴 |
| **Deals → Won** | 13.9% 🔴 | 16.2% | 26.0% 🟢 | 17.0% |
| **Top risk** | 180 stale deals | — | Qualified→Deals gap | Response time kills conversion |


Author: Lenin Uzcategui...
Agent AI: Claude Code.