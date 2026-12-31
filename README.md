# @block52/ui-sdk

Shared React UI primitives and helpers for Block52 apps. Presentational components (tooltip,
dropdown, pagination, sliding tabs, toast, copy button, animated background) plus the shared
pure helpers (type guards, encoding, entropy, Sit & Go schedule), originally extracted from the
[Block52 desktop app](https://github.com/block52/desktop) and [web UI](https://github.com/block52/ui).

> **This repo is the source of truth.** The desktop and web apps consume the published
> package and keep no local copies. Fix a component or helper here, publish a new version,
> then bump the consumers. (The original desktop `sync:ui-sdk` script is retired.)

## Install

```bash
yarn add @block52/ui-sdk
```

Peer dependencies (provided by the consuming app): `react`, `react-dom`, `motion`.

## Usage

```tsx
import { Tooltip, Pagination, Dropdown, SlidingTabs } from "@block52/ui-sdk";
import "@block52/ui-sdk/styles.css"; // once, at the app root
```

## Components

- `AnimatedBackground`
- `CopyButton`
- `Dropdown`
- `Pagination`
- `SlidingTabs`
- `TickPills`: a row of tick-to-arm pills where at most one is ticked and "none" is a normal state (the poker apps' pre-action bar)
- `ToastViewport` (+ toast context)
- `Tooltip`

## Helpers

- Type guards: `hasValue`, `isNullish`, `isEmpty`, `hasElements`, `safeLength`, `isBlank`,
  `hasContent`, `isRecord`, `isString`, `isNumber`, `isBoolean` (mirrors `pvm/ts/src/utils/guards.ts`)
- `base64ToHex`, `generateSystemEntropy`, `generatePlayerSeedHex`
- Sit & Go schedule: `parseSngSchedule` (https-only links), `getUpcomingSngs`, `formatCountdown`,
  `formatUtcLabel`, `formatLocalLabel` and the timezone math behind them
- `paginate` / `pageInfo` / `pageButtons`, `copyText`, `useCopyToClipboard`
- `useLatchedDelay` (+ `AUTO_ACTION_DELAY_MS`): latch, wait, fire once. The core of an action the app takes for the user when a
  condition comes true; `fire` is read at fire time and a cancelled timer reopens the latch
- `truncateMiddle`: the start and end of a long address, hash or id ("b521rg…fj9p"); a short value comes back whole
- `timeAgo` ("just now", "12s ago", "3m ago", "2h ago", "4d ago") and `agoParts` (the unit and count, for an app
  that words it itself)

## Charts

The dependency-free SVG chart kit shared by the website and the Circle console lives in its own entry, so apps that
do not draw charts never load it:

```tsx
import { TrendChart, Donut, Gauge, HeatGrid, ShareBar, ProgressBar, Sparkline, useCountUp } from "@block52/ui-sdk/charts";
import "@block52/ui-sdk/charts.css"; // once, at the app root
```

- `TrendChart` (wave, bars or table, with compare and zoom), `BarChart`, `Sparkline`, `Donut`, `Gauge`, `HeatGrid`,
  `ShareBar`, `ProgressBar`, `ChartSwitch`, `useChartStyle`, `useCountUp`, the `CHART` colours
- The maths behind them: `smoothPath`, `areaPath`, `ticksFor`, `changePct`, `changeText`, `changeTone`, `donutArcs`,
  `peakCell`, `hourLabel`, `labelEvery`, `tipShift`, `cardShare`, `isFlat`

**The charts need Tailwind.** Their layout is written in Tailwind utility classes, so the app must run Tailwind and
scan this package, or the charts render unstyled:

```js
// tailwind.config.js
content: ["./src/**/*.{ts,tsx}", "./node_modules/@block52/ui-sdk/dist/charts.{js,cjs}"],
```

Out of scope: poker-domain components (table, wallet, modals). Those stay in the desktop app.

## Develop

```bash
yarn build       # tsup → dist (ESM + CJS + .d.ts + index.css)
yarn test        # vitest (component tests opt into jsdom per file)
yarn typecheck
yarn lint
```

## Release

Publishing is done by CI, never from a laptop.

1. Bump `version` in `package.json` through a PR.
2. Publish a GitHub release tagged with the same version:

   ```bash
   gh release create v0.3.0 --target <full commit sha> --title v0.3.0 --notes "…"
   ```

3. `.github/workflows/publish.yml` lints, tests, builds, checks the tag matches `package.json` and runs `npm publish`.

It uses npm Trusted Publishing, so there is no token to rotate. The package's settings on npmjs.com must list this
repository and `publish.yml` as a trusted publisher.

## License

[CC0-1.0](./LICENSE)
