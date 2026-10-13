# AVIKRAT Frontend Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the frontend foundation for AVIKRAT — a Vite + React + TypeScript site with 11 routes, a typed data layer, a reusable component library, and integration seams for a Phase 2 backend.

**Architecture:** Strict left-to-right layering: `types` → `data` → `services` → `hooks` → `components` → `pages`. Components never import domain records directly; they call async service functions through hooks. Every measurable value carries an explicit `DataStatus`, and the UI renders a shared empty state unless `status === 'available'` and the value is non-null — which makes fabricated benchmark numbers structurally impossible.

**Tech Stack:** Vite 7, React 19, TypeScript 5 (strict), Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`), react-router-dom v7, lucide-react.

**Spec:** `docs/superpowers/specs/2026-10-04-frontend-foundation-design.md`

---

## Global Constraints

These apply to every task. Values are copied verbatim from the spec.

**Runtime dependencies are exactly four:** `react`, `react-dom`, `react-router-dom`, `lucide-react`. Tailwind is build-time only. Adding a fifth runtime dependency requires a new decision.

**No test framework.** Spec §2.2 excludes automated tests at the client's explicit instruction. Every task's verification gate is therefore:

```bash
npm run typecheck && npm run lint && npm run build
```

All three must pass with zero errors before the task is complete. Do not add Vitest, Jest, or Testing Library.

**TypeScript strict mode stays on.** No `any`, no `@ts-ignore`, no non-null assertions (`!`) used to silence the compiler. Fix the type instead.

**Components use semantic design tokens only.** Permitted: `bg-surface`, `bg-surface-raised`, `bg-surface-sunken`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `text-accent`, `bg-accent`, `text-accent-contrast`, `text-status-*`, `font-sans`, `font-mono`. Forbidden: raw palette utilities (`bg-gray-900`, `text-slate-500`), raw hex in a className, arbitrary values like `bg-[#1a1a1a]`. All raw values live in `src/styles/theme.css` and nowhere else.

**No fabricated numbers.** Never write a performance figure, percentage, multiplier, currency amount, tokens/sec, latency, or context length anywhere in the codebase — not in components, not in data, not in comments. Unmeasured values are `null` with `status: 'pending'` or `'research'`.

**No prohibited claims.** Never write "90% cheaper", "unlimited context", "constant memory", "India's first", or any quantified or superlative performance claim. Brand copy lives in `src/data/brand.ts`.

**No prohibited imagery.** No AI-generated images, robots, faces, neural-network graphics, brains, 3D objects, particle effects, or heavy gradients. Visuals come from CSS, inline SVG, typography, grids, borders, and geometric elements. `src/assets/images/` stays empty.

**No animation library.** CSS transitions under 200ms only. Everything animated respects `prefers-reduced-motion`.

**No backend.** No `fetch` to any real endpoint, no env vars pointing at services, no localStorage persistence, no auth. Service functions marked `Phase 2` return static data.

**Commit after every task** using the message in its final step. Stage only files that task created or modified.

**Data access rule.** Pages and components must reach domain records through hooks
(`useModels`, `useModel`, `useBenchmarks`, `useResearch`, `useSolutions`), never by
importing `data/models`, `data/benchmarks`, `data/research`, or `data/solutions`
directly — those four become API-backed in Phase 2 (spec §11).

The exception is site copy, which never becomes remote and is imported directly:
`data/brand`, `data/navigation`, `data/company`, `data/resources`, and the named
`hiddenStateSimulator` export. The reason for the split is the Phase 2 surface, not
whether the content is editorial: models and benchmarks get live status and live
numbers; brand copy does not.

---

## File Responsibility Map

Locked in before task definitions. One responsibility per file.

### Configuration
| Path | Responsibility |
| ---- | -------------- |
| `package.json` | Scripts and dependency manifest |
| `vite.config.ts` | Vite plugins (React, Tailwind) |
| `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` | Strict TS config |
| `eslint.config.js` | Flat ESLint config |
| `index.html` | Static head defaults, root node |
| `.gitignore` | Vite/TS/editor ignores |

### Styles
| Path | Responsibility |
| ---- | -------------- |
| `src/styles/theme.css` | Every raw color, font, radius, spacing value. The single file the visual theme pass edits. |
| `src/styles/index.css` | Tailwind import, `@theme` mapping, base element defaults, `.sr-only` |

### Domain layer
| Path | Responsibility |
| ---- | -------------- |
| `src/types/index.ts` | All TypeScript contracts. Imports nothing. |
| `src/data/brand.ts` | Company name, tagline, positioning, claims |
| `src/data/navigation.ts` | Nav items, CTA, footer groups |
| `src/data/models.ts` | Model records |
| `src/data/benchmarks.ts` | Benchmark records |
| `src/data/research.ts` | Research topics, Hidden State Simulator |
| `src/data/solutions.ts` | Solution records |
| `src/data/company.ts` | Mission, vision, philosophy, story, team |
| `src/data/resources.ts` | Resource entries |

### Service layer
| Path | Responsibility |
| ---- | -------------- |
| `src/services/models.ts` | `getModels()`, `getModelById()` |
| `src/services/benchmarks.ts` | `getBenchmarks()`, `getBenchmarksByCategory()` |
| `src/services/research.ts` | `getResearchTopics()` |
| `src/services/solutions.ts` | `getSolutions()` |
| `src/services/submitInquiry.ts` | `submitInquiry()` — simulated, no network |

### Hooks
| Path | Responsibility |
| ---- | -------------- |
| `src/hooks/useAsync.ts` | Generic `{ data, error, loading }` wrapper |
| `src/hooks/useModels.ts` | Models query |
| `src/hooks/useModel.ts` | Single model query by id |
| `src/hooks/useBenchmarks.ts` | Benchmarks query, optional category filter |
| `src/hooks/useResearch.ts` | Research topics query |
| `src/hooks/useSolutions.ts` | Solutions query |
| `src/hooks/useSeo.ts` | Document head metadata writer |

### Primitives
| Path | Responsibility |
| ---- | -------------- |
| `layout/Container.tsx` | Max-width + responsive gutters |
| `layout/Section.tsx` | Vertical rhythm + tone variant |
| `layout/Grid.tsx` | Responsive column helper |
| `layout/PageHeader.tsx` | Eyebrow / H1 / lede block |
| `layout/DataStatusPanel.tsx` | Shared empty state for unmeasured values |
| `layout/ScrollToTop.tsx` | Resets scroll on route change |
| `layout/RootLayout.tsx` | Header + main + Outlet + Footer + skip link |
| `buttons/Button.tsx` | Polymorphic button/link |
| `cards/StatusBadge.tsx` | `DataStatus` → label + tone |
| `cards/MetricCard.tsx` | One `Metric`, empty-state aware |
| `cards/FeatureCard.tsx` | Icon + title + body |
| `cards/ModelCard.tsx` | Model summary card |
| `cards/ResearchCard.tsx` | Research topic card |

### Navigation and footer
| Path | Responsibility |
| ---- | -------------- |
| `navigation/Header.tsx` | Logo, nav, CTA, mobile trigger |
| `navigation/NavLinkItem.tsx` | Single nav link, active state |
| `navigation/MobileMenu.tsx` | Focus-trapped dialog |
| `footer/Footer.tsx` | Wordmark, tagline, link groups, legal row |
| `assets/logo/Logo.tsx` | Typographic wordmark component |

### Diagrams
| Path | Responsibility |
| ---- | -------------- |
| `diagrams/StageConnector.tsx` | Reusable SVG arrow between stages |
| `diagrams/ArchitectureFlow.tsx` | Five-stage AVIKRAT pipeline |
| `diagrams/ComparisonDiagram.tsx` | Traditional vs AVIKRAT |
| `diagrams/ProcessFlow.tsx` | Generic labelled step chain |

**Diagram construction note.** `ArchitectureFlow` and `ProcessFlow` compose HTML stage
elements with inline SVG connectors rather than one monolithic `<svg>`. This satisfies
the spec's no-imagery rule, keeps text as real DOM text for screen readers, and lets
the mobile layout reflow with flexbox instead of maintaining two SVG variants. All SVG
carries `role="img"` with an `aria-label`, or `aria-hidden` when decorative.

### Benchmark
| Path | Responsibility |
| ---- | -------------- |
| `benchmark/BenchmarkCard.tsx` | Metric, description, status, comparison |
| `benchmark/BenchmarkComparison.tsx` | Paired bars when both values exist |
| `benchmark/BenchmarkPreviewStrip.tsx` | Compact four-metric Home row |
| `benchmark/BenchmarkTable.tsx` | Table on desktop, definition list on mobile |

### Sections and forms
| Path | Responsibility |
| ---- | -------------- |
| `sections/HeroSection.tsx` | Home hero — type, rule, status. No imagery. |
| `sections/ProblemSection.tsx` | The long-context cost problem |
| `sections/TechConceptSection.tsx` | Architecture concept + diagram |
| `sections/ComparisonSection.tsx` | Traditional vs AVIKRAT |
| `sections/DeploymentSection.tsx` | First deployment |
| `sections/BenchmarkPreviewSection.tsx` | Home benchmark preview |
| `sections/ApplicationsSection.tsx` | Solutions preview |
| `sections/ResearchSection.tsx` | Research preview |
| `sections/CompanySection.tsx` | India section |
| `sections/CTASection.tsx` | Reusable CTA band |
| `forms/ContactForm.tsx` | Validated form, simulated submit |

### Pages and routing
| Path | Responsibility |
| ---- | -------------- |
| `src/routes/index.tsx` | `AppRoutes` — the route table, per spec §4.3 |
| `src/App.tsx` | `BrowserRouter` + `RootLayout` + `AppRoutes`. Thin composition root. |
| `src/main.tsx` | React root |
| `src/pages/Home.tsx` | `/` — composes all ten sections |
| `src/pages/Technology.tsx` | `/technology` |
| `src/pages/Models.tsx` | `/models` |
| `src/pages/QwenModel.tsx` | `/models/qwen3-1.7b` |
| `src/pages/Benchmarks.tsx` | `/benchmarks` |
| `src/pages/Research.tsx` | `/research` |
| `src/pages/Solutions.tsx` | `/solutions` |
| `src/pages/Company.tsx` | `/company` |
| `src/pages/Resources.tsx` | `/resources` |
| `src/pages/Contact.tsx` | `/contact` |
| `src/pages/NotFound.tsx` | `*` |

---

## Task 1: Toolchain and Project Scaffold

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx`

**Interfaces:**
- Consumes: nothing
- Produces: working `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`. `src/App.tsx` default-exports `App`.

- [ ] **Step 1: Scaffold the Vite project**

```bash
cd "/home/tony/Desktop/AVIKRAT 2.0"
npm create vite@latest . -- --template react-ts
```

The directory contains `docs/` and `.git/`. Choose to continue without overwriting them. If Vite refuses to scaffold into a non-empty directory, scaffold into a temporary directory and move the generated files in.

- [ ] **Step 2: Install dependencies**

```bash
npm install react-router-dom lucide-react
npm install -D tailwindcss @tailwindcss/vite
```

Confirm `package.json` lists exactly `react`, `react-dom`, `react-router-dom`, `lucide-react` under `dependencies`.

- [ ] **Step 3: Wire the Tailwind v4 Vite plugin**

Replace `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Step 4: Set package.json scripts**

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "lint": "eslint .",
  "typecheck": "tsc --noEmit"
}
```

- [ ] **Step 5: Write index.html with static SEO defaults**

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow" />
    <title>AVIKRAT — AI inference, fundamentally more efficient.</title>
    <meta
      name="description"
      content="AVIKRAT is building inference infrastructure that changes how AI systems carry context — reducing the memory and compute burden of long-running workloads."
    />
    <meta property="og:site_name" content="AVIKRAT" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="AVIKRAT — AI inference, fundamentally more efficient." />
    <meta
      property="og:description"
      content="Inference infrastructure that changes how AI systems carry context."
    />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Write .gitignore**

```
node_modules
dist
dist-ssr
*.local
.DS_Store
.vite
*.tsbuildinfo
.env
.env.*
!.env.example
```

- [ ] **Step 7: Replace App and main, remove template assets**

`src/App.tsx`:

```tsx
function App() {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      AVIKRAT
    </div>
  )
}

export default App
```

`src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

const container = document.getElementById('root')

if (!container) {
  throw new Error('Root element #root not found')
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

```bash
rm -f src/App.css src/index.css src/assets/react.svg public/vite.svg
```

- [ ] **Step 8: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "chore: scaffold Vite + React + TypeScript + Tailwind v4 toolchain"
```

---

## Task 2: Design Token System

**Files:**
- Create: `src/styles/theme.css`, `src/styles/index.css`
- Modify: `src/main.tsx` (add stylesheet import)

**Interfaces:**
- Consumes: nothing
- Produces: Tailwind utilities from CSS custom properties — colors `surface`, `surface-raised`, `surface-sunken`, `border`, `border-strong`, `text-primary`, `text-secondary`, `text-muted`, `accent`, `accent-hover`, `accent-contrast`, `status-available`, `status-pending`, `status-research`; `font-sans`, `font-mono`; `p-section` spacing; `rounded-sm/md/lg`; `.sr-only`.

- [ ] **Step 1: Write theme.css — the only file containing raw values**

```css
/*
 * Design tokens — the single source of truth for every raw value.
 *
 * PHASE 1: these are deliberately plain, unopinionated placeholders. The
 * visual direction arrives in a later phase and replaces values in this
 * file only. Components must never hardcode a color.
 */

:root {
  --surface: oklch(1 0 0);
  --surface-raised: oklch(0.985 0.002 250);
  --surface-sunken: oklch(0.962 0.003 250);

  --border-subtle: oklch(0.915 0.004 250);
  --border-strong: oklch(0.82 0.005 250);

  --text-primary: oklch(0.21 0.008 250);
  --text-secondary: oklch(0.41 0.008 250);
  --text-muted: oklch(0.545 0.008 250);

  --accent: oklch(0.47 0.1 245);
  --accent-hover: oklch(0.41 0.1 245);
  --accent-contrast: oklch(1 0 0);

  --status-available: oklch(0.45 0.11 155);
  --status-pending: oklch(0.51 0.09 70);
  --status-research: oklch(0.47 0.1 285);

  --font-sans:
    ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto,
    'Helvetica Neue', Arial, sans-serif;
  --font-mono:
    ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas,
    'Liberation Mono', monospace;

  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;

  --section-padding: 5rem;
}

@media (min-width: 768px) {
  :root {
    --section-padding: 7rem;
  }
}

@media (min-width: 1280px) {
  :root {
    --section-padding: 8rem;
  }
}
```

- [ ] **Step 2: Write index.css mapping tokens into Tailwind v4**

```css
@import 'tailwindcss';
@import './theme.css';

@theme inline {
  --color-surface: var(--surface);
  --color-surface-raised: var(--surface-raised);
  --color-surface-sunken: var(--surface-sunken);

  --color-border: var(--border-subtle);
  --color-border-strong: var(--border-strong);

  --color-text-primary: var(--text-primary);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);

  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-contrast: var(--accent-contrast);

  --color-status-available: var(--status-available);
  --color-status-pending: var(--status-pending);
  --color-status-research: var(--status-research);

  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);

  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-lg: var(--radius-lg);

  --spacing-section: var(--section-padding);
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  body {
    background-color: var(--surface);
    color: var(--text-primary);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
    border-radius: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}

@utility sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

Tailwind v4 exposes `sr-only` natively, so the `@utility` block is a fallback for
consistency across versions. If `sr-only` already resolves, delete this block.

- [ ] **Step 3: Import the stylesheet in main.tsx**

First line of `src/main.tsx`:

```tsx
import './styles/index.css'
```

- [ ] **Step 4: Verify a token utility resolves**

Temporarily set `App.tsx`'s wrapper to
`bg-surface-sunken text-text-secondary border border-border p-section font-mono`,
run `npm run dev`, and confirm a sunken band with mono text, generous padding, and a
hairline border — proving `@theme inline` mapped the tokens. Revert `App.tsx` to the
Task 1 version before continuing.

- [ ] **Step 5: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add semantic design token system with Tailwind v4 @theme"
```

---

## Task 3: Type Contracts

**Files:**
- Create: `src/types/index.ts`

**Interfaces:**
- Consumes: nothing
- Produces: `DataStatus`, `Metric`, `Model`, `Benchmark`, `BenchmarkCategory`, `ResearchTopic`, `Solution`, `InquiryType`, `InquiryPayload`, `InquiryResult`, `NavItem`, `FooterGroup`, `AsyncState<T>`

- [ ] **Step 1: Write src/types/index.ts**

```ts
/**
 * Domain contracts for AVIKRAT.
 *
 * Imports nothing and is the root of the dependency graph.
 *
 * The `status` + nullable-value pairing is load-bearing: UI must render an
 * empty state unless `status === 'available'` AND the value is non-null.
 * This makes fabricated benchmark numbers structurally impossible rather
 * than merely discouraged.
 */

export type DataStatus = 'available' | 'pending' | 'research'

export interface Metric {
  value: number | string | null
  unit: string | null
  status: DataStatus
  note?: string
}

export interface Model {
  id: string
  name: string
  provider: string
  /** The open-weight base model. AVIKRAT does not claim to have trained it. */
  baseModel: string
  /** The inference architecture applied to the base model. */
  architecture: string
  parameters: Metric
  status: DataStatus
  contextLength: Metric
  benchmarkStatus: DataStatus
  summary: string
  metrics: {
    memory: Metric
    ttft: Metric
    tokensPerSecond: Metric
    inferenceCost: Metric
  }
}

export type BenchmarkCategory =
  | 'memory'
  | 'cost'
  | 'throughput'
  | 'latency'
  | 'context'
  | 'quality'

export interface Benchmark {
  id: string
  metric: string
  description: string
  unit: string | null
  /** Unmeasured until verified. Never populate speculatively. */
  baseline: number | null
  avikrat: number | null
  status: DataStatus
  category: BenchmarkCategory
}

export interface ResearchTopic {
  id: string
  title: string
  description: string
  status: DataStatus
  phase: string
}

export interface Solution {
  id: string
  title: string
  description: string
  /** Lucide icon name, resolved by the caller via a typed lookup map. */
  icon: string
  status: DataStatus
  capabilities: string[]
}

export type InquiryType =
  | 'deploy'
  | 'research'
  | 'partnership'
  | 'investor'
  | 'general'

export interface InquiryPayload {
  name: string
  email: string
  organization: string
  inquiryType: InquiryType
  message: string
}

export interface InquiryResult {
  ok: boolean
  reference: string
}

export interface NavItem {
  label: string
  to: string
}

export interface FooterGroup {
  title: string
  links: NavItem[]
}

export interface AsyncState<T> {
  data: T | null
  error: Error | null
  loading: boolean
}
```

- [ ] **Step 2: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: define domain type contracts with status-driven value contract"
```

---

## Task 4: Data Layer

**Files:**
- Create: `src/data/brand.ts`, `navigation.ts`, `models.ts`, `benchmarks.ts`, `research.ts`, `solutions.ts`, `company.ts`, `resources.ts`

**Interfaces:**
- Consumes: types from Task 3
- Produces: `brand`, `navItems`, `primaryCta`, `footerGroups`, `models`, `benchmarks`, `researchTopics`, `hiddenStateSimulator`, `solutions`, `company`, `resources`, `ResourceEntry`

- [ ] **Step 1: Write src/data/brand.ts**

```ts
import type { DataStatus } from '../types'

/**
 * Single origin for all brand and claim copy. Change copy here, never in
 * components.
 */

export const brand = {
  name: 'AVIKRAT',
  tagline: 'प्रज्ञाया नवीनं रूपम्',
  positioning: 'AI inference, fundamentally more efficient.',
  supportingStatement:
    'AVIKRAT is building inference infrastructure that changes how AI systems carry context — reducing the memory and compute burden of long-running workloads.',
  keyMessage: "Long context shouldn't require growing infrastructure.",
  description:
    'AVIKRAT is an India-based deep-tech company building inference infrastructure for long-context and long-running AI systems.',
  location: 'India',
  claims: [
    {
      id: 'efficient-inference',
      text: 'AI inference, fundamentally more efficient.',
      status: 'available' as DataStatus,
    },
    {
      id: 'context-carrying',
      text: 'Inference infrastructure that changes how AI systems carry context.',
      status: 'available' as DataStatus,
    },
    {
      id: 'long-running-workloads',
      text: 'Reducing the memory and compute burden of long-running workloads.',
      status: 'available' as DataStatus,
    },
    {
      id: 'infrastructure-scaling',
      text: "Long context shouldn't require growing infrastructure.",
      status: 'available' as DataStatus,
    },
  ],
} as const
```

- [ ] **Step 2: Write src/data/navigation.ts**

```ts
import type { FooterGroup, NavItem } from '../types'

export const navItems: NavItem[] = [
  { label: 'Technology', to: '/technology' },
  { label: 'Models', to: '/models' },
  { label: 'Benchmarks', to: '/benchmarks' },
  { label: 'Research', to: '/research' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Company', to: '/company' },
]

/**
 * The model is not live, so the CTA routes to the deployment page rather
 * than implying a working inference endpoint.
 */
export const primaryCta = {
  label: 'Try AVIKRAT',
  to: '/models/qwen3-1.7b',
  status: 'pending' as const,
}

export const footerGroups: FooterGroup[] = [
  {
    title: 'Technology',
    links: [
      { label: 'Architecture', to: '/technology' },
      { label: 'Benchmarks', to: '/benchmarks' },
      { label: 'Research', to: '/research' },
    ],
  },
  {
    title: 'Models',
    links: [
      { label: 'All models', to: '/models' },
      { label: 'Qwen3-1.7B × AVIKRAT', to: '/models/qwen3-1.7b' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/company' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Resources', to: '/resources' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
```

- [ ] **Step 3: Write src/data/models.ts**

Every measured value is `null`, so the empty state is the only reachable rendering.

```ts
import type { Model } from '../types'

export const models: Model[] = [
  {
    id: 'qwen3-1.7b',
    name: 'Qwen3-1.7B × AVIKRAT',
    provider: 'AVIKRAT',
    baseModel: 'Qwen3-1.7B',
    architecture: 'AVIKRAT',
    parameters: { value: '1.7B', unit: 'parameters', status: 'available' },
    status: 'pending',
    contextLength: { value: null, unit: null, status: 'pending' },
    benchmarkStatus: 'pending',
    summary:
      "AVIKRAT's first model deployment will demonstrate its inference architecture using Qwen3-1.7B.",
    metrics: {
      memory: { value: null, unit: null, status: 'pending' },
      ttft: { value: null, unit: 'ms', status: 'pending' },
      tokensPerSecond: { value: null, unit: 'tokens/sec', status: 'pending' },
      inferenceCost: { value: null, unit: null, status: 'pending' },
    },
  },
]
```

- [ ] **Step 4: Write src/data/benchmarks.ts**

```ts
import type { Benchmark } from '../types'

/**
 * All values are null and all statuses are 'pending'. Populate a row only
 * when verified measurements exist for both baseline and AVIKRAT.
 */
export const benchmarks: Benchmark[] = [
  {
    id: 'memory',
    metric: 'Memory',
    description:
      'Peak memory footprint required to sustain a long-running inference session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'memory',
  },
  {
    id: 'inference-cost',
    metric: 'Inference Cost',
    description: 'Compute cost to sustain a long-running inference session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'cost',
  },
  {
    id: 'tokens-per-second',
    metric: 'Tokens / sec',
    description: 'Sustained generation throughput during long-context decoding.',
    unit: 'tokens/sec',
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'throughput',
  },
  {
    id: 'time-to-first-token',
    metric: 'Time to First Token',
    description: 'Latency before the first generated token is returned.',
    unit: 'ms',
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'latency',
  },
  {
    id: 'long-context-performance',
    metric: 'Long-context performance',
    description:
      'Sustained behaviour as accumulated context grows across a session.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'context',
  },
  {
    id: 'quality-retention',
    metric: 'Quality retention',
    description:
      'Output quality held relative to full-context inference as context accumulates.',
    unit: null,
    baseline: null,
    avikrat: null,
    status: 'pending',
    category: 'quality',
  },
]
```

- [ ] **Step 5: Write src/data/research.ts**

```ts
import type { DataStatus, ResearchTopic } from '../types'

export const researchTopics: ResearchTopic[] = [
  {
    id: 'long-context-inference',
    title: 'Long-context inference',
    description:
      'Inference strategies for maintaining useful signal as accumulated context grows well beyond a single forward pass.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'persistent-hidden-state',
    title: 'Persistent hidden state',
    description:
      'Carrying representation across decoding steps so earlier context does not need to be re-processed on every token.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'state-compression',
    title: 'Context and state compression',
    description:
      'Compressing accumulated history into a bounded persistent state rather than letting it grow without limit.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'efficient-decoding',
    title: 'Efficient decoding',
    description:
      'Reducing per-token work so long-running sessions stay tractable as state accumulates.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'memory-efficient-ai',
    title: 'Memory-efficient AI',
    description:
      'Treating memory as a first-class design constraint of inference rather than an afterthought.',
    status: 'research',
    phase: 'Active research',
  },
  {
    id: 'inference-systems',
    title: 'Inference systems',
    description:
      'The systems layer beneath the model — how state is stored, carried, and accessed during generation.',
    status: 'research',
    phase: 'Active research',
  },
]

/**
 * Proof of concept. Must never be presented as production technology.
 */
export const hiddenStateSimulator: {
  id: string
  title: string
  description: string
  status: DataStatus
  phase: string
  disclaimer: string
} = {
  id: 'hidden-state-simulator',
  title: 'Hidden State Simulator',
  description:
    'A research prototype that simulates the behaviour of a persistent hidden state across a decoding session, used to study what compression of accumulated context costs in output quality. It exists to make the underlying research question measurable, not to ship a production capability.',
  status: 'research',
  phase: 'Proof of concept',
  disclaimer:
    'Research stage. Not a production capability, and not available for deployment.',
}
```

- [ ] **Step 6: Write src/data/solutions.ts**

```ts
import type { Solution } from '../types'

export const solutions: Solution[] = [
  {
    id: 'ai-infrastructure',
    title: 'AI Infrastructure',
    description:
      'Inference infrastructure for teams whose workloads outgrow conventional context handling.',
    icon: 'Server',
    status: 'pending',
    capabilities: [
      'Long-running inference sessions',
      'Persistent state handling',
      'Context management',
    ],
  },
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI',
    description:
      'Sustained assistant and retrieval workloads that must hold context across an entire working session.',
    icon: 'Building2',
    status: 'pending',
    capabilities: [
      'Session-scale context',
      'Document-heavy workflows',
      'Consistent response behaviour',
    ],
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description:
      'Agents that accumulate observations across many steps, where per-step context cost compounds quickly.',
    icon: 'Workflow',
    status: 'pending',
    capabilities: [
      'Multi-step state accumulation',
      'Tool-use history retention',
      'Bounded per-step cost',
    ],
  },
  {
    id: 'long-running-ai',
    title: 'Long-running AI',
    description:
      'Processes that stay active for hours or days rather than completing within a single request.',
    icon: 'Clock',
    status: 'pending',
    capabilities: [
      'Extended session duration',
      'Stable memory footprint',
      'No unbounded state growth',
    ],
  },
  {
    id: 'edge-ai',
    title: 'Edge AI',
    description:
      'Local and constrained deployments where memory headroom, not raw compute, is the binding limit.',
    icon: 'Cpu',
    status: 'pending',
    capabilities: [
      'Reduced memory footprint',
      'Constrained-environment operation',
      'On-device feasibility',
    ],
  },
  {
    id: 'real-time-ai',
    title: 'Real-time AI',
    description:
      'Interactive systems where per-token latency compounds against the length of the session so far.',
    icon: 'Zap',
    status: 'pending',
    capabilities: [
      'Consistent per-token latency',
      'Predictable session behaviour',
      'Interactive responsiveness',
    ],
  },
]
```

- [ ] **Step 7: Write src/data/company.ts**

```ts
import type { DataStatus } from '../types'

export const company = {
  headline: "Built in India. Designed for the world's AI infrastructure.",
  location: 'India',
  mission:
    'To make long-context AI practical by changing how inference carries context, so that sustained workloads do not demand proportionally growing infrastructure.',
  vision:
    'Inference infrastructure that holds long-running context without holding long-running cost or memory. Systems that stay efficient as they stay useful.',
  philosophy: [
    {
      id: 'systems-first',
      title: 'Systems before models',
      body: 'Efficiency gains that matter at scale live in the inference layer, not only in the weights. We work on the layer that runs.',
    },
    {
      id: 'measure-dont-assert',
      title: 'Measure, do not assert',
      body: 'We publish what we can verify. Claims without measurements behind them do not go on this site.',
    },
    {
      id: 'boring-reliability',
      title: 'Boring reliability',
      body: 'Infrastructure earns trust by behaving predictably under long-running load, not by being novel.',
    },
    {
      id: 'research-integrity',
      title: 'Research integrity',
      body: 'Work at a research stage is labelled as such. Proofs of concept are not presented as products.',
    },
  ],
  story: [
    'AVIKRAT is an India-based deep-tech company researching how AI systems carry context.',
    'The observation that shaped the work: extending context naively extends the work required to use it. Every additional token of history adds to what must be processed on every subsequent step.',
    'That cost is what makes long-running AI systems expensive to operate — and it is a systems problem rather than a modelling one.',
    'AVIKRAT is researching an inference architecture that separates what must be carried from what must be recomputed, so that accumulated context does not translate directly into growing infrastructure.',
    'The first deployment will demonstrate that architecture on Qwen3-1.7B, an existing open-weight model. The model is not the contribution; the inference architecture is.',
  ],
  /**
   * Team details are not published. Roles describe the structure without
   * inventing people, titles, or backgrounds.
   */
  team: {
    status: 'pending' as DataStatus,
    note: 'Team details have not been published. Roles below describe the structure AVIKRAT is building toward.',
    roles: [
      {
        id: 'research',
        title: 'Research',
        description: 'Inference architecture and long-context research.',
      },
      {
        id: 'systems',
        title: 'Systems Engineering',
        description: 'Serving stack, state management, runtime performance.',
      },
      {
        id: 'infrastructure',
        title: 'Infrastructure',
        description: 'Deployment, observability, operational reliability.',
      },
    ],
  },
} as const
```

- [ ] **Step 8: Write src/data/resources.ts**

```ts
import type { DataStatus } from '../types'

export interface ResourceEntry {
  id: string
  title: string
  kind: 'paper' | 'note' | 'documentation' | 'link'
  description: string
  status: DataStatus
}

export const resources: ResourceEntry[] = [
  {
    id: 'architecture-overview',
    title: 'Inference architecture overview',
    kind: 'documentation',
    description:
      'A walkthrough of the AVIKRAT inference architecture and the separation of persistent state from the recent window.',
    status: 'pending',
  },
  {
    id: 'long-context-notes',
    title: 'Long-context inference notes',
    kind: 'note',
    description:
      'Working notes on the memory and compute behaviour of long-running inference sessions.',
    status: 'pending',
  },
  {
    id: 'hidden-state-simulator',
    title: 'Hidden State Simulator',
    kind: 'paper',
    description:
      'The research prototype used to study what persistent state compression costs in output quality. Proof of concept.',
    status: 'research',
  },
  {
    id: 'benchmark-methodology',
    title: 'Benchmark methodology',
    kind: 'documentation',
    description:
      'How AVIKRAT benchmarks are constructed and validated. Published alongside the first results.',
    status: 'pending',
  },
]
```

- [ ] **Step 9: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add data layer with all benchmark values marked pending"
```

---

## Task 5: Service Facade and Hooks

**Files:**
- Create: `src/services/models.ts`, `benchmarks.ts`, `research.ts`, `solutions.ts`, `submitInquiry.ts`, `src/hooks/useAsync.ts`, `useModels.ts`, `useModel.ts`, `useBenchmarks.ts`, `useResearch.ts`, `useSolutions.ts`, `useSeo.ts`

**Interfaces:**
- Consumes: `src/data/*`, `src/types/index.ts`
- Produces: `getModels(): Promise<Model[]>`, `getModelById(id: string): Promise<Model | null>`, `getBenchmarks(): Promise<Benchmark[]>`, `getBenchmarksByCategory(category: BenchmarkCategory): Promise<Benchmark[]>`, `getResearchTopics(): Promise<ResearchTopic[]>`, `getSolutions(): Promise<Solution[]>`, `submitInquiry(payload: InquiryPayload): Promise<InquiryResult>`, `useAsync<T>(fn: () => Promise<T>, deps?: readonly unknown[]): AsyncState<T>`, `useModels(): AsyncState<Model[]>`, `useModel(id: string): AsyncState<Model>`, `useBenchmarks(category?: BenchmarkCategory): AsyncState<Benchmark[]>`, `useResearch(): AsyncState<ResearchTopic[]>`, `useSolutions(): AsyncState<Solution[]>`, `useSeo(input: SeoInput): void`, `SeoInput = { title: string; description: string; path: string; ogType?: 'website' | 'article' }`

- [ ] **Step 1: Write the query services**

`src/services/models.ts`:

```ts
import { models } from '../data/models'
import type { Model } from '../types'

/**
 * Phase 2: replace the body with `fetch('/api/models').then(r => r.json())`.
 * The signature is the contract components already depend on.
 */

export async function getModels(): Promise<Model[]> {
  return models
}

export async function getModelById(id: string): Promise<Model | null> {
  return models.find((model) => model.id === id) ?? null
}
```

`src/services/benchmarks.ts`:

```ts
import { benchmarks } from '../data/benchmarks'
import type { Benchmark, BenchmarkCategory } from '../types'

export async function getBenchmarks(): Promise<Benchmark[]> {
  return benchmarks
}

export async function getBenchmarksByCategory(
  category: BenchmarkCategory,
): Promise<Benchmark[]> {
  return benchmarks.filter((benchmark) => benchmark.category === category)
}
```

`src/services/research.ts`:

```ts
import { researchTopics } from '../data/research'
import type { ResearchTopic } from '../types'

export async function getResearchTopics(): Promise<ResearchTopic[]> {
  return researchTopics
}
```

`src/services/solutions.ts`:

```ts
import { solutions } from '../data/solutions'
import type { Solution } from '../types'

export async function getSolutions(): Promise<Solution[]> {
  return solutions
}
```

- [ ] **Step 2: Write src/services/submitInquiry.ts**

```ts
import type { InquiryPayload, InquiryResult } from '../types'

/**
 * PHASE 1: performs NO network request and stores nothing.
 *
 * The delay exists so the form's pending state is exercisable, not to imply
 * a real submission. Replace the body with a POST in Phase 2; the signature
 * and the resulting UI states do not change.
 */
export async function submitInquiry(
  _payload: InquiryPayload,
): Promise<InquiryResult> {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return {
    ok: true,
    reference: `AVK-${Date.now().toString(36).toUpperCase()}`,
  }
}
```

- [ ] **Step 3: Write src/hooks/useAsync.ts**

```ts
import { useEffect, useState } from 'react'
import type { AsyncState } from '../types'

/**
 * Minimal async state wrapper. Already models loading and error so the UI can
 * render skeletons and failures the moment a service returns real data.
 */
export function useAsync<T>(
  fn: () => Promise<T>,
  deps: readonly unknown[] = [],
): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    error: null,
    loading: true,
  })

  useEffect(() => {
    let cancelled = false

    setState({ data: null, error: null, loading: true })

    fn()
      .then((data) => {
        if (!cancelled) {
          setState({ data, error: null, loading: false })
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            error: error instanceof Error ? error : new Error(String(error)),
            loading: false,
          })
        }
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
```

- [ ] **Step 4: Write the query hooks**

`src/hooks/useModels.ts`:

```ts
import { useAsync } from './useAsync'
import { getModels } from '../services/models'
import type { AsyncState, Model } from '../types'

export function useModels(): AsyncState<Model[]> {
  return useAsync<Model[]>(getModels, [])
}
```

`src/hooks/useModel.ts`:

```ts
import { useAsync } from './useAsync'
import { getModelById } from '../services/models'
import type { AsyncState, Model } from '../types'

export function useModel(id: string): AsyncState<Model> {
  return useAsync<Model>(async () => {
    const model = await getModelById(id)

    if (!model) {
      throw new Error(`Model not found: ${id}`)
    }

    return model
  }, [id])
}
```

`src/hooks/useBenchmarks.ts`:

```ts
import { useAsync } from './useAsync'
import { getBenchmarks, getBenchmarksByCategory } from '../services/benchmarks'
import type { AsyncState, Benchmark, BenchmarkCategory } from '../types'

export function useBenchmarks(
  category?: BenchmarkCategory,
): AsyncState<Benchmark[]> {
  return useAsync<Benchmark[]>(
    () => (category ? getBenchmarksByCategory(category) : getBenchmarks()),
    [category],
  )
}
```

`src/hooks/useResearch.ts`:

```ts
import { useAsync } from './useAsync'
import { getResearchTopics } from '../services/research'
import type { AsyncState, ResearchTopic } from '../types'

export function useResearch(): AsyncState<ResearchTopic[]> {
  return useAsync<ResearchTopic[]>(getResearchTopics, [])
}
```

`src/hooks/useSolutions.ts`:

```ts
import { useAsync } from './useAsync'
import { getSolutions } from '../services/solutions'
import type { AsyncState, Solution } from '../types'

export function useSolutions(): AsyncState<Solution[]> {
  return useAsync<Solution[]>(getSolutions, [])
}
```

- [ ] **Step 5: Write src/hooks/useSeo.ts**

```ts
import { useEffect } from 'react'
import { brand } from '../data/brand'

export interface SeoInput {
  title: string
  description: string
  path: string
  ogType?: 'website' | 'article'
}

const SITE_URL = 'https://avikrat.ai'

function upsertMeta(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

/**
 * Writes document head metadata on route change. Avoids adding
 * react-helmet-async for a single-document-app concern.
 */
export function useSeo({
  title,
  description,
  path,
  ogType = 'website',
}: SeoInput): void {
  useEffect(() => {
    const fullTitle = `${title} — ${brand.name}`
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url)
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertCanonical(url)
  }, [title, description, path, ogType])
}
```

- [ ] **Step 6: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add service facade, async hooks, and SEO metadata hook"
```

---

## Task 6: Layout Primitives, Button, StatusBadge

**Files:**
- Create: `src/components/layout/Container.tsx`, `Section.tsx`, `Grid.tsx`, `PageHeader.tsx`, `DataStatusPanel.tsx`, `src/components/buttons/Button.tsx`, `src/components/cards/StatusBadge.tsx`

**Interfaces:**
- Consumes: nothing
- Produces: `Container({ children, className? })`, `Section({ children, tone?: 'default' | 'sunken' | 'raised', id?, className? })`, `Grid({ children, cols?: 2 | 3 | 4, className? })`, `PageHeader({ eyebrow, title, lede? })`, `DataStatusPanel({ label, status?, note? })`, `StatusBadge({ status })`, `Button({ children, to?, href?, variant?, size?, type?, className?, disabled?, onClick?, ariaLabel? })`

- [ ] **Step 1: Write Container, Section, Grid**

`Container.tsx`:

```tsx
import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  )
}
```

`Section.tsx`:

```tsx
import type { ReactNode } from 'react'
import { Container } from './Container'

interface SectionProps {
  children: ReactNode
  tone?: 'default' | 'sunken' | 'raised'
  id?: string
  className?: string
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  default: '',
  sunken: 'bg-surface-sunken',
  raised: 'bg-surface-raised',
}

export function Section({
  children,
  tone = 'default',
  id,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-14 md:py-20 lg:py-section ${toneClasses[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}
```

`Grid.tsx`:

```tsx
import type { ReactNode } from 'react'

interface GridProps {
  children: ReactNode
  cols?: 2 | 3 | 4
  className?: string
}

const colsClasses: Record<NonNullable<GridProps['cols']>, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}

export function Grid({ children, cols = 3, className = '' }: GridProps) {
  return (
    <div className={`grid grid-cols-1 gap-6 ${colsClasses[cols]} ${className}`}>
      {children}
    </div>
  )
}
```

- [ ] **Step 2: Write PageHeader**

```tsx
interface PageHeaderProps {
  eyebrow: string
  title: string
  lede?: string
}

export function PageHeader({ eyebrow, title, lede }: PageHeaderProps) {
  return (
    <header className="max-w-3xl">
      <p className="font-mono text-xs tracking-widest text-accent uppercase">{eyebrow}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      {lede ? <p className="mt-5 text-lg leading-relaxed text-text-secondary">{lede}</p> : null}
    </header>
  )
}
```

- [ ] **Step 3: Write StatusBadge**

```tsx
import type { DataStatus } from '../../types'

interface StatusBadgeProps {
  status: DataStatus
}

/** Status is never conveyed by colour alone — every tone ships with a text label. */
const statusConfig: Record<DataStatus, { label: string; className: string }> = {
  available: {
    label: 'Available',
    className: 'border-status-available/30 bg-status-available/10 text-status-available',
  },
  pending: {
    label: 'Coming soon',
    className: 'border-status-pending/30 bg-status-pending/10 text-status-pending',
  },
  research: {
    label: 'Research stage',
    className: 'border-status-research/30 bg-status-research/10 text-status-research',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-xs ${config.className}`}
    >
      {config.label}
    </span>
  )
}
```

- [ ] **Step 4: Write DataStatusPanel — the shared empty state**

```tsx
import type { DataStatus } from '../../types'
import { StatusBadge } from '../cards/StatusBadge'

interface DataStatusPanelProps {
  label: string
  status?: DataStatus
  note?: string
}

/**
 * The single rendering for any value that has not been measured. Used
 * wherever `status !== 'available'` so every empty state looks identical.
 */
export function DataStatusPanel({
  label,
  status = 'pending',
  note,
}: DataStatusPanelProps) {
  return (
    <div className="rounded-md border border-dashed border-border-strong bg-surface-raised p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
          {label}
        </span>
        <StatusBadge status={status} />
      </div>
      <p className="mt-3 text-sm text-text-muted">
        {note ?? 'Awaiting verified measurements. No figures are published until they are.'}
      </p>
    </div>
  )
}
```

- [ ] **Step 5: Write Button**

```tsx
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: Variant
  size?: Size
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
  onClick?: () => void
  ariaLabel?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-contrast hover:bg-accent-hover',
  secondary: 'border border-border-strong text-text-primary hover:bg-surface-sunken',
  ghost: 'text-text-secondary hover:bg-surface-sunken hover:text-text-primary',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
}

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
```

- [ ] **Step 6: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add layout primitives, Button, StatusBadge, and empty-state panel"
```

---

## Task 7: Card Components

**Files:**
- Create: `src/components/cards/MetricCard.tsx`, `FeatureCard.tsx`, `ModelCard.tsx`, `ResearchCard.tsx`

**Interfaces:**
- Consumes: `Metric`, `Model`, `ResearchTopic` types; `StatusBadge` and `DataStatusPanel` (Task 6)
- Produces: `MetricCard({ label, metric })`, `FeatureCard({ icon, title, description })` where `icon: ReactNode`, `ModelCard({ model })`, `ResearchCard({ topic })`

- [ ] **Step 1: Write MetricCard — enforces the empty-state contract**

```tsx
import type { Metric } from '../../types'
import { DataStatusPanel } from '../layout/DataStatusPanel'

interface MetricCardProps {
  label: string
  metric: Metric
}

/**
 * Renders a value only when status is 'available' AND the value is non-null.
 * Any other combination falls through to the shared empty state, so an
 * unmeasured metric can never display a number.
 */
export function MetricCard({ label, metric }: MetricCardProps) {
  if (metric.status !== 'available' || metric.value === null) {
    return <DataStatusPanel label={label} status={metric.status} note={metric.note} />
  }

  return (
    <div className="rounded-md border border-border bg-surface p-5">
      <p className="font-mono text-xs tracking-wide text-text-muted uppercase">{label}</p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-mono text-3xl font-semibold text-text-primary tabular-nums">
          {metric.value}
        </span>
        {metric.unit ? (
          <span className="text-sm text-text-secondary">{metric.unit}</span>
        ) : null}
      </p>
      {metric.note ? <p className="mt-2 text-sm text-text-muted">{metric.note}</p> : null}
    </div>
  )
}
```

- [ ] **Step 2: Write FeatureCard**

```tsx
import type { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="rounded-md border border-border bg-surface p-6">
      <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-raised text-accent">
        {icon}
      </div>
      <h3 className="mt-4 text-base font-semibold text-text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{description}</p>
    </article>
  )
}
```

- [ ] **Step 3: Write ModelCard**

```tsx
import { Link } from 'react-router-dom'
import type { Model } from '../../types'
import { StatusBadge } from './StatusBadge'

interface ModelCardProps {
  model: Model
}

export function ModelCard({ model }: ModelCardProps) {
  return (
    <article className="rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="break-words text-lg font-semibold text-text-primary">{model.name}</h3>
          <p className="mt-1 font-mono text-xs text-text-muted">
            {model.baseModel} + {model.architecture}
          </p>
        </div>
        <StatusBadge status={model.status} />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-secondary">{model.summary}</p>

      <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 text-sm">
        <div>
          <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
            Base model
          </dt>
          <dd className="mt-1 text-text-primary">{model.baseModel}</dd>
        </div>
        <div>
          <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
            Architecture
          </dt>
          <dd className="mt-1 text-text-primary">{model.architecture}</dd>
        </div>
      </dl>

      <Link
        to={`/models/${model.id}`}
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
      >
        View deployment
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  )
}
```

- [ ] **Step 4: Write ResearchCard**

```tsx
import type { ResearchTopic } from '../../types'
import { StatusBadge } from './StatusBadge'

interface ResearchCardProps {
  topic: ResearchTopic
}

export function ResearchCard({ topic }: ResearchCardProps) {
  return (
    <article className="rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{topic.title}</h3>
        <StatusBadge status={topic.status} />
      </div>
      <p className="mt-1 font-mono text-xs text-text-muted">{topic.phase}</p>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{topic.description}</p>
    </article>
  )
}
```

- [ ] **Step 5: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add MetricCard, FeatureCard, ModelCard, ResearchCard"
```

---

## Task 8: Technical Diagrams

**Files:**
- Create: `src/components/diagrams/StageConnector.tsx`, `ArchitectureFlow.tsx`, `ComparisonDiagram.tsx`, `ProcessFlow.tsx`

**Interfaces:**
- Consumes: nothing
- Produces: `StageConnector({ direction: 'down' | 'right' })`, `ArchitectureFlow()`, `ComparisonDiagram()`, `ProcessFlow({ steps })`

- [ ] **Step 1: Write StageConnector**

```tsx
interface StageConnectorProps {
  direction: 'down' | 'right'
}

export function StageConnector({ direction }: StageConnectorProps) {
  const isDown = direction === 'down'

  return (
    <div
      className={`flex items-center justify-center ${isDown ? 'py-1' : 'px-1'}`}
      aria-hidden="true"
    >
      <svg
        width={isDown ? 16 : 40}
        height={isDown ? 24 : 16}
        viewBox={isDown ? '0 0 16 24' : '0 0 40 16'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={isDown ? 'M8 0 V20' : 'M0 8 H32'}
          stroke="currentColor"
          strokeWidth="1"
          className="text-border-strong"
        />
        <path
          d={isDown ? 'M4 17 L8 22 L12 17' : 'M29 4 L34 8 L29 12'}
          stroke="currentColor"
          strokeWidth="1"
          className="text-border-strong"
        />
      </svg>
    </div>
  )
}
```

- [ ] **Step 2: Write ArchitectureFlow — the six-stage pipeline**

```tsx
import { StageConnector } from './StageConnector'

interface Stage {
  title: string
  body: string
}

const stages: Stage[] = [
  {
    title: 'Long context',
    body: 'Accumulated history and current context enter the session.',
  },
  {
    title: 'Global prefill',
    body: 'The full session is processed once, up front.',
  },
  {
    title: 'Compact persistent state',
    body: 'History is compressed into bounded state instead of being retained in full.',
  },
  {
    title: 'Local recent window',
    body: 'A small recent window carries immediate detail alongside the persistent state.',
  },
  {
    title: 'Efficient inference',
    body: 'Each decoding step works against bounded state rather than the whole session.',
  },
  {
    title: 'Next token',
    body: 'A token is produced, and the cycle repeats without state growing unbounded.',
  },
]

export function ArchitectureFlow() {
  return (
    <div
      role="img"
      aria-label="AVIKRAT inference pipeline: long context flows into a global prefill, which produces a compact persistent state paired with a local recent window, feeding efficient inference that emits the next token."
    >
      <ol className="mx-auto flex max-w-5xl flex-col gap-0 md:flex-row md:items-start">
        {stages.map((stage, index) => (
          <li key={stage.title} className="flex flex-1 flex-col items-center">
            <div className="w-full rounded-md border border-border bg-surface p-4">
              <span className="font-mono text-xs text-text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-1 text-sm font-semibold text-text-primary">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{stage.body}</p>
            </div>
            {index < stages.length - 1 ? <StageConnector direction="down" /> : null}
          </li>
        ))}
      </ol>
    </div>
  )
}
```

On desktop the `<ol>` is a flex row and each connector sits inside its `<li>`, so the
last stage has no trailing connector. The connector stays vertical in both layouts —
unambiguous reading order beats a rotating arrow that costs a second SVG variant.

- [ ] **Step 3: Write ComparisonDiagram**

```tsx
import { StageConnector } from './StageConnector'

interface ColumnStage {
  title: string
  emphasis: boolean
}

const traditional: ColumnStage[] = [
  { title: 'Full context retained', emphasis: false },
  { title: 'Re-processed every step', emphasis: false },
  { title: 'State grows with session', emphasis: true },
  { title: 'Cost grows with state', emphasis: true },
]

const avikrat: ColumnStage[] = [
  { title: 'Global prefill once', emphasis: false },
  { title: 'Compact persistent state', emphasis: true },
  { title: 'Local recent window', emphasis: false },
  { title: 'Bounded per-step work', emphasis: true },
]

function Column({
  heading,
  caption,
  stages,
}: {
  heading: string
  caption: string
  stages: ColumnStage[]
}) {
  return (
    <div className="flex-1">
      <h3 className="font-mono text-xs tracking-widest text-text-muted uppercase">{heading}</h3>
      <p className="mt-2 text-sm text-text-secondary">{caption}</p>
      <ol className="mt-5">
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <div
              className={`rounded-md border p-4 text-sm ${
                stage.emphasis
                  ? 'border-border-strong bg-surface-raised font-medium text-text-primary'
                  : 'border-border bg-surface text-text-secondary'
              }`}
            >
              {stage.title}
            </div>
            {index < stages.length - 1 ? <StageConnector direction="down" /> : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Structural comparison only. Growth is conveyed through border weight and
 * stage emphasis — there is no numeric axis, because no measurement exists.
 */
export function ComparisonDiagram() {
  return (
    <div
      role="img"
      aria-label="Comparison of traditional inference against AVIKRAT. Traditional inference retains full context and reprocesses it every step, so state and cost grow with the session. AVIKRAT performs a global prefill once and maintains a compact persistent state with a local recent window, keeping per-step work bounded."
      className="grid gap-8 md:grid-cols-2 md:gap-12"
    >
      <Column
        heading="Traditional inference"
        caption="Context is retained and revisited in full on every decoding step."
        stages={traditional}
      />
      <Column
        heading="AVIKRAT"
        caption="Context is processed once, then carried forward in bounded form."
        stages={avikrat}
      />
    </div>
  )
}
```

- [ ] **Step 4: Write ProcessFlow**

```tsx
import { StageConnector } from './StageConnector'

interface ProcessFlowProps {
  steps: { title: string; description: string }[]
}

export function ProcessFlow({ steps }: ProcessFlowProps) {
  return (
    <ol className="grid gap-0 md:grid-cols-3 md:gap-6">
      {steps.map((step, index) => (
        <li key={step.title}>
          <div className="rounded-md border border-border bg-surface p-5">
            <span className="font-mono text-xs text-text-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-1 text-sm font-semibold text-text-primary">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {step.description}
            </p>
          </div>
          {index < steps.length - 1 ? <StageConnector direction="down" /> : null}
        </li>
      ))}
    </ol>
  )
}
```

- [ ] **Step 5: Verify the diagrams visually**

Temporarily render `<ArchitectureFlow />`, `<ComparisonDiagram />`, and
`<ProcessFlow steps={[...]} />` in `App.tsx`, run `npm run dev`, and confirm: the
pipeline renders as numbered stages with arrows, stacks vertically on narrow widths;
the comparison shows two labelled columns side by side at ≥768px. Then revert `App.tsx`
to its Task 1 content.

- [ ] **Step 6: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add SVG architecture, comparison, and process diagrams"
```

---

## Task 9: Benchmark Components

**Files:**
- Create: `src/components/benchmark/BenchmarkCard.tsx`, `BenchmarkComparison.tsx`, `BenchmarkPreviewStrip.tsx`, `BenchmarkTable.tsx`

**Interfaces:**
- Consumes: `Benchmark` type; `StatusBadge` and `DataStatusPanel` (Task 6)
- Produces: `BenchmarkCard({ benchmark })`, `BenchmarkComparison({ benchmark })`, `BenchmarkPreviewStrip({ benchmarks })`, `BenchmarkTable({ benchmarks })`

- [ ] **Step 1: Write BenchmarkComparison — bars only when both values exist**

```tsx
import type { Benchmark } from '../../types'
import { DataStatusPanel } from '../layout/DataStatusPanel'

interface BenchmarkComparisonProps {
  benchmark: Benchmark
}

/**
 * Renders paired bars only when status is 'available' and both values are
 * non-null. Any other case renders the shared empty state, so the site cannot
 * display a chart built from unverified numbers.
 */
export function BenchmarkComparison({ benchmark }: BenchmarkComparisonProps) {
  const hasBoth =
    benchmark.status === 'available' &&
    benchmark.baseline !== null &&
    benchmark.avikrat !== null

  if (!hasBoth) {
    return (
      <DataStatusPanel
        label={benchmark.metric}
        status={benchmark.status}
        note="Results appear here once both a baseline and an AVIKRAT measurement are verified."
      />
    )
  }

  const baseline = benchmark.baseline ?? 0
  const avikrat = benchmark.avikrat ?? 0
  const max = Math.max(baseline, avikrat) || 1

  const rows = [
    { label: 'Baseline', value: baseline, bar: 'bg-border-strong' },
    { label: 'AVIKRAT', value: avikrat, bar: 'bg-accent' },
  ]

  return (
    <dl className="space-y-3">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex items-baseline justify-between gap-2">
            <dt className="font-mono text-xs tracking-wide text-text-muted uppercase">
              {row.label}
            </dt>
            <dd className="font-mono text-sm text-text-primary tabular-nums">
              {row.value}
              {benchmark.unit ? ` ${benchmark.unit}` : ''}
            </dd>
          </div>
          <div className="mt-1.5 h-1.5 w-full rounded-sm bg-surface-sunken">
            <div
              className={`h-full rounded-sm ${row.bar}`}
              style={{ width: `${Math.max((row.value / max) * 100, 2)}%` }}
            />
          </div>
        </div>
      ))}
    </dl>
  )
}
```

- [ ] **Step 2: Write BenchmarkCard**

```tsx
import type { Benchmark } from '../../types'
import { StatusBadge } from '../cards/StatusBadge'
import { BenchmarkComparison } from './BenchmarkComparison'

interface BenchmarkCardProps {
  benchmark: Benchmark
}

export function BenchmarkCard({ benchmark }: BenchmarkCardProps) {
  return (
    <article className="flex flex-col rounded-md border border-border bg-surface p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-text-primary">{benchmark.metric}</h3>
        <StatusBadge status={benchmark.status} />
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
        {benchmark.description}
      </p>

      <div className="mt-5">
        <BenchmarkComparison benchmark={benchmark} />
      </div>
    </article>
  )
}
```

- [ ] **Step 3: Write BenchmarkPreviewStrip**

```tsx
import { Link } from 'react-router-dom'
import type { Benchmark } from '../../types'

interface BenchmarkPreviewStripProps {
  benchmarks: Benchmark[]
}

/**
 * Compact variant for the Home page: label plus a literal "Coming soon".
 * The dashed DataStatusPanel treatment would be visually noisy repeated
 * four times in a row, so the full panel is reserved for /benchmarks.
 */
export function BenchmarkPreviewStrip({ benchmarks }: BenchmarkPreviewStripProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benchmarks.map((benchmark) => (
          <div key={benchmark.id} className="rounded-md border border-border bg-surface px-4 py-3">
            <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
              {benchmark.metric}
            </p>
            <p className="mt-1.5 text-sm font-medium text-text-primary">Coming soon</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-sm text-text-muted">
        No benchmark figures are published until both a baseline and an AVIKRAT
        measurement have been verified.
      </p>

      <Link
        to="/benchmarks"
        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
      >
        View benchmark methodology
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}
```

- [ ] **Step 4: Write BenchmarkTable**

```tsx
import type { Benchmark } from '../../types'

interface BenchmarkTableProps {
  benchmarks: Benchmark[]
}

function statusLabel(benchmark: Benchmark) {
  return benchmark.status === 'available' ? 'Measured' : 'Coming soon'
}

export function BenchmarkTable({ benchmarks }: BenchmarkTableProps) {
  return (
    <>
      {/* Desktop: semantic table */}
      <div className="hidden overflow-x-auto rounded-md border border-border md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            AVIKRAT benchmark metrics and their current measurement status
          </caption>
          <thead>
            <tr className="border-b border-border bg-surface-raised">
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Metric
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Unit
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-mono text-xs tracking-wide text-text-muted uppercase"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {benchmarks.map((benchmark) => (
              <tr key={benchmark.id} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-medium text-text-primary">
                  {benchmark.metric}
                </th>
                <td className="px-4 py-3 text-text-secondary">{benchmark.category}</td>
                <td className="px-4 py-3 font-mono text-text-secondary">
                  {benchmark.unit ?? '—'}
                </td>
                <td className="px-4 py-3 text-text-secondary">{statusLabel(benchmark)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked definition list */}
      <dl className="space-y-3 md:hidden">
        {benchmarks.map((benchmark) => (
          <div key={benchmark.id} className="rounded-md border border-border bg-surface p-4">
            <dt className="font-medium text-text-primary">{benchmark.metric}</dt>
            <dd className="mt-2 space-y-1 text-sm text-text-secondary">
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Category{' '}
                </span>
                {benchmark.category}
              </p>
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Unit{' '}
                </span>
                {benchmark.unit ?? '—'}
              </p>
              <p>
                <span className="font-mono text-xs tracking-wide text-text-muted uppercase">
                  Status{' '}
                </span>
                {statusLabel(benchmark)}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}
```

- [ ] **Step 5: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add benchmark card, comparison bars, preview strip, and responsive table"
```

---

## Task 10: Header, Mobile Menu, Footer, Root Layout

**Files:**
- Create: `src/assets/logo/Logo.tsx`, `src/components/navigation/Logo` (via `assets`), `src/components/navigation/NavLinkItem.tsx`, `Header.tsx`, `MobileMenu.tsx`, `src/components/footer/Footer.tsx`, `src/components/layout/RootLayout.tsx`

**Interfaces:**
- Consumes: `navItems`, `primaryCta`, `footerGroups`, `brand`; `Button`, `Container`, `StatusBadge`
- Produces: `Logo({ className? })`, `NavLinkItem({ to, label })`, `Header()`, `MobileMenu({ open, onClose })`, `Footer()`, `RootLayout()`

- [ ] **Step 1: Write Logo**

```tsx
interface LogoProps {
  className?: string
}

/**
 * Typographic wordmark only — no pictorial mark in Phase 1, so the visual
 * theme phase can restyle it without an asset pipeline.
 */
export function Logo({ className = '' }: LogoProps) {
  return (
    <span
      className={`font-mono text-base font-semibold tracking-[0.2em] text-text-primary ${className}`}
    >
      AVIKRAT
    </span>
  )
}
```

- [ ] **Step 2: Write NavLinkItem**

```tsx
import { NavLink } from 'react-router-dom'

interface NavLinkItemProps {
  to: string
  label: string
}

/** React Router's NavLink sets aria-current="page" on the active link. */
export function NavLinkItem({ to, label }: NavLinkItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-3 py-2 text-sm transition-colors duration-150 ${
          isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
        }`
      }
    >
      {label}
    </NavLink>
  )
}
```

- [ ] **Step 3: Write MobileMenu with focus trap**

```tsx
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { brand } from '../../data/brand'
import { navItems, primaryCta } from '../../data/navigation'
import { Logo } from '../../assets/logo/Logo'
import { NavLinkItem } from './NavLinkItem'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) {
      return
    }

    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )

      if (!focusable || focusable.length === 0) {
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus()
    }
  }, [open, onClose])

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-text-primary/20" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute inset-x-0 top-0 max-h-dvh overflow-y-auto border-b border-border bg-surface p-5"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-text-secondary hover:bg-surface-sunken"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-1 font-mono text-xs text-text-muted">{brand.tagline}</p>

        <nav aria-label="Mobile" className="mt-6">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLinkItem to={item.to} label={item.label} />
              </li>
            ))}
            <li>
              <NavLinkItem to="/resources" label="Resources" />
            </li>
            <li>
              <NavLinkItem to="/contact" label="Contact" />
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 flex min-h-11 w-full items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-contrast"
        >
          {primaryCta.label}
        </button>
      </div>
    </div>
  )
}
```

The menu CTA is a `<button>` that closes the menu rather than a link, because
navigating from inside a focus-trapped dialog requires the dialog to unmount first.
Once closed the header's own CTA link carries the user to `/models/qwen3-1.7b`.

- [ ] **Step 4: Write Header**

```tsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { navItems, primaryCta } from '../../data/navigation'
import { Container } from '../layout/Container'
import { StatusBadge } from '../cards/StatusBadge'
import { Logo } from '../../assets/logo/Logo'
import { NavLinkItem } from './NavLinkItem'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" aria-label="AVIKRAT home" className="flex items-center">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {navItems.map((item) => (
              <NavLinkItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Badge sits outside the filled button so its label keeps contrast. */}
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to={primaryCta.to}
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-contrast transition-colors duration-150 hover:bg-accent-hover"
              >
                {primaryCta.label}
              </Link>
              <StatusBadge status={primaryCta.status} />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-md text-text-secondary hover:bg-surface-sunken lg:hidden"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
```

- [ ] **Step 5: Write Footer**

```tsx
import { Link } from 'react-router-dom'
import { brand } from '../../data/brand'
import { footerGroups } from '../../data/navigation'
import { Container } from '../layout/Container'
import { Logo } from '../../assets/logo/Logo'

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-sunken">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 font-mono text-sm text-text-muted">{brand.tagline}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              {brand.positioning}
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-text-secondary transition-colors duration-150 hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} {brand.name}. {brand.location}.
          </p>
          <Link
            to="/contact"
            className="text-sm text-text-secondary transition-colors duration-150 hover:text-text-primary"
          >
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  )
}
```

- [ ] **Step 6: Write RootLayout**

```tsx
import { Outlet } from 'react-router-dom'
import { Header } from '../navigation/Header'
import { Footer } from '../footer/Footer'

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-text-primary">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-accent-contrast"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
```

- [ ] **Step 7: Verify navigation behaviour manually**

Run `npm run dev`. Confirm: the desktop nav appears at ≥1024px and is hidden below it;
the `Menu` button appears below 1024px only; opening the menu focuses the close button
and traps Tab at both ends; Escape closes; focus returns to the `Menu` button; body
scroll locks while open; the skip link appears on first Tab and jumps to `#main`.

- [ ] **Step 8: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add header, focus-trapped mobile menu, footer, and root layout"
```

---

## Task 11: Routing Shell and Page Stubs

**Files:**
- Create: `src/routes/index.tsx`, `src/components/layout/ScrollToTop.tsx`, `src/pages/NotFound.tsx`, and ten temporary page stubs
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `RootLayout` (Task 10), `PageHeader`, `Section`
- Produces: `AppRoutes: RouteObject[]` for `<Routes>`, plus `ScrollToTop`. Each page module default-exports a component. All ten content stubs are replaced by Tasks 14–17.

- [ ] **Step 1: Write ScrollToTop**

```tsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
```

- [ ] **Step 2: Create the ten temporary page stubs**

Create each file below so the router compiles. Tasks 14–17 replace all ten wholesale.

`src/pages/Home.tsx`:

```tsx
export default function Home() {
  return <div className="p-10">Home</div>
}
```

`src/pages/Technology.tsx`:

```tsx
export default function Technology() {
  return <div className="p-10">Technology</div>
}
```

`src/pages/Models.tsx`:

```tsx
export default function Models() {
  return <div className="p-10">Models</div>
}
```

`src/pages/QwenModel.tsx`:

```tsx
export default function QwenModel() {
  return <div className="p-10">QwenModel</div>
}
```

`src/pages/Benchmarks.tsx`:

```tsx
export default function Benchmarks() {
  return <div className="p-10">Benchmarks</div>
}
```

`src/pages/Research.tsx`:

```tsx
export default function Research() {
  return <div className="p-10">Research</div>
}
```

`src/pages/Solutions.tsx`:

```tsx
export default function Solutions() {
  return <div className="p-10">Solutions</div>
}
```

`src/pages/Company.tsx`:

```tsx
export default function Company() {
  return <div className="p-10">Company</div>
}
```

`src/pages/Resources.tsx`:

```tsx
export default function Resources() {
  return <div className="p-10">Resources</div>
}
```

`src/pages/Contact.tsx`:

```tsx
export default function Contact() {
  return <div className="p-10">Contact</div>
}
```

Then write the real `src/pages/NotFound.tsx`:

```tsx
import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'

export default function NotFound() {
  useSeo({
    title: 'Page not found',
    description: 'The page you were looking for does not exist.',
    path: '/404',
  })

  return (
    <Section>
      <PageHeader
        eyebrow="404"
        title="Page not found"
        lede="That page does not exist. It may have moved, or the address may be mistyped."
      />
      <p className="mt-6">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-accent-contrast hover:bg-accent-hover"
        >
          Back to {brand.name}
        </Link>
      </p>
    </Section>
  )
}
```

- [ ] **Step 3: Write the route table in src/routes/index.tsx**

Spec §4.3 puts the route table in `routes/` so `App.tsx` stays a thin composition
root.

```tsx
import type { RouteObject } from 'react-router-dom'
import Home from '../pages/Home'
import Technology from '../pages/Technology'
import Models from '../pages/Models'
import QwenModel from '../pages/QwenModel'
import Benchmarks from '../pages/Benchmarks'
import Research from '../pages/Research'
import Solutions from '../pages/Solutions'
import Company from '../pages/Company'
import Resources from '../pages/Resources'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

export const AppRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: 'technology', element: <Technology /> },
  { path: 'models', element: <Models /> },
  { path: 'models/qwen3-1.7b', element: <QwenModel /> },
  { path: 'benchmarks', element: <Benchmarks /> },
  { path: 'research', element: <Research /> },
  { path: 'solutions', element: <Solutions /> },
  { path: 'company', element: <Company /> },
  { path: 'resources', element: <Resources /> },
  { path: 'contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]
```

Add `import type { JSX } from 'react'` only if the compiler asks for it; with React 19
types the JSX namespace is ambient.

Paths are relative because these routes render inside the `RootLayout` route, so they
nest under its `/`. The catch-all must stay last.

- [ ] **Step 4: Replace App.tsx**

```tsx
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import { ScrollToTop } from './components/layout/ScrollToTop'
import { AppRoutes } from './routes'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootLayout />}>
          {AppRoutes}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

- [ ] **Step 5: Verify every route resolves**

Run `npm run dev` and visit each of `/`, `/technology`, `/models`,
`/models/qwen3-1.7b`, `/benchmarks`, `/research`, `/solutions`, `/company`,
`/resources`, `/contact`, and a bogus path. Expected: the first ten render their stub
label inside the header/footer shell; the bogus path renders the 404 page.

- [ ] **Step 6: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add route table, scroll restoration, not-found page, and page stubs"
```

---

## Task 12: Home Page Sections

**Files:**
- Create: `src/components/sections/HeroSection.tsx`, `ProblemSection.tsx`, `TechConceptSection.tsx`, `ComparisonSection.tsx`, `DeploymentSection.tsx`, `BenchmarkPreviewSection.tsx`, `ApplicationsSection.tsx`, `ResearchSection.tsx`, `CompanySection.tsx`, `CTASection.tsx`

**Interfaces:**
- Consumes: `brand`, `primaryCta`; `Button`, `Section`, `PageHeader`, `Container`, `Grid`, `FeatureCard`, `ModelCard`, `ResearchCard`, `StatusBadge`, `DataStatusPanel`, `ArchitectureFlow`, `ComparisonDiagram`, `BenchmarkPreviewStrip`, `useModels`, `useBenchmarks`, `useResearch`, `useSolutions`
- Produces: the ten section components above

- [ ] **Step 1: Write HeroSection — type, rule, status. No imagery.**

```tsx
import { brand } from '../../data/brand'
import { primaryCta } from '../../data/navigation'
import { Button } from '../buttons/Button'
import { Container } from '../layout/Container'
import { StatusBadge } from '../cards/StatusBadge'

export function HeroSection() {
  return (
    <section className="border-b border-border bg-surface py-20 md:py-28 lg:py-section">
      <Container>
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase">
              {brand.tagline}
            </p>
            <StatusBadge status={primaryCta.status} />
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {brand.positioning}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            {brand.supportingStatement}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button to={primaryCta.to} size="lg">
              {primaryCta.label}
            </Button>
            <Button to="/technology" variant="secondary" size="lg">
              See the architecture
            </Button>
          </div>

          <p className="mt-8 border-l-2 border-border-strong pl-4 text-sm text-text-muted">
            {brand.keyMessage}
          </p>
        </div>
      </Container>
    </section>
  )
}
```

- [ ] **Step 2: Write ProblemSection**

```tsx
import { Cpu, Layers, TrendingUp } from 'lucide-react'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { Grid } from '../layout/Grid'
import { FeatureCard } from '../cards/FeatureCard'

const problems = [
  {
    icon: <Layers size={18} aria-hidden="true" />,
    title: 'Context is revisited, not remembered',
    description:
      'In conventional inference, earlier context is re-processed on every decoding step. Adding context adds work to every step that follows.',
  },
  {
    icon: <Cpu size={18} aria-hidden="true" />,
    title: 'Memory grows with the session',
    description:
      'A conversation or agent run that keeps accumulating history carries an accumulating memory footprint for as long as it runs.',
  },
  {
    icon: <TrendingUp size={18} aria-hidden="true" />,
    title: 'Cost follows context length',
    description:
      'Because per-step work scales with what is carried, the infrastructure required to keep a long-running session responsive grows with it.',
  },
]

export function ProblemSection() {
  return (
    <Section tone="sunken" id="problem">
      <PageHeader
        eyebrow="The problem"
        title="Long context is expensive because it is re-read, not carried"
        lede="The cost of long-running AI is not only in the tokens generated. It is in the work required to keep earlier context available on every subsequent step."
      />

      <Grid cols={3} className="mt-12">
        {problems.map((problem) => (
          <FeatureCard
            key={problem.title}
            icon={problem.icon}
            title={problem.title}
            description={problem.description}
          />
        ))}
      </Grid>
    </Section>
  )
}
```

- [ ] **Step 3: Write TechConceptSection and ComparisonSection**

`TechConceptSection.tsx`:

```tsx
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { ArchitectureFlow } from '../diagrams/ArchitectureFlow'

export function TechConceptSection() {
  return (
    <Section id="technology">
      <PageHeader
        eyebrow="Technology"
        title="Separate what must be carried from what must be recomputed"
        lede="AVIKRAT processes an accumulated session once, then carries it forward in bounded form — a compact persistent state alongside a small recent window."
      />

      <div className="mt-12">
        <ArchitectureFlow />
      </div>
    </Section>
  )
}
```

`ComparisonSection.tsx`:

```tsx
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { ComparisonDiagram } from '../diagrams/ComparisonDiagram'
import { DataStatusPanel } from '../layout/DataStatusPanel'

export function ComparisonSection() {
  return (
    <Section tone="sunken" id="comparison">
      <PageHeader
        eyebrow="Comparison"
        title="How it differs from conventional inference"
        lede="The diagram below is a structural comparison of how context is handled. It is not a measurement."
      />

      <div className="mt-12">
        <ComparisonDiagram />
      </div>

      <div className="mt-10 max-w-2xl">
        <DataStatusPanel
          label="Measured comparison"
          note="Quantitative results comparing conventional inference with AVIKRAT will appear here once benchmark measurements are verified."
        />
      </div>
    </Section>
  )
}
```

- [ ] **Step 4: Write DeploymentSection**

```tsx
import { Link } from 'react-router-dom'
import { useModels } from '../../hooks/useModels'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { ModelCard } from '../cards/ModelCard'

export function DeploymentSection() {
  const { data: models } = useModels()
  const model = models?.[0]

  return (
    <Section id="deployment">
      <PageHeader
        eyebrow="First deployment"
        title="Qwen3-1.7B × AVIKRAT"
        lede="AVIKRAT's first model deployment will demonstrate its inference architecture using Qwen3-1.7B."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-start">
        <div className="rounded-md border border-border bg-surface p-6">
          <h3 className="font-mono text-xs tracking-widest text-text-muted uppercase">
            Qwen3-1.7B
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            An existing open-weight model. AVIKRAT uses it as a base and does not claim
            to have trained it.
          </p>
        </div>

        <div className="rounded-md border border-accent/40 bg-surface p-6">
          <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
            AVIKRAT
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            The inference architecture and infrastructure layer applied to that model.
            This is the contribution.
          </p>
        </div>
      </div>

      {model ? (
        <div className="mt-6">
          <ModelCard model={model} />
        </div>
      ) : null}

      <p className="mt-6 text-sm">
        <Link to="/models" className="font-medium text-accent hover:text-accent-hover">
          All models →
        </Link>
      </p>
    </Section>
  )
}
```

- [ ] **Step 5: Write BenchmarkPreviewSection**

```tsx
import { useBenchmarks } from '../../hooks/useBenchmarks'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { BenchmarkPreviewStrip } from '../benchmark/BenchmarkPreviewStrip'

export function BenchmarkPreviewSection() {
  const { data: benchmarks } = useBenchmarks()

  return (
    <Section tone="sunken" id="benchmarks">
      <PageHeader
        eyebrow="Benchmarks"
        title="Measurements, once they exist"
        lede="AVIKRAT publishes comparative figures only when both a baseline and an AVIKRAT measurement have been verified. Until then, these metrics are explicitly unmeasured."
      />

      <div className="mt-12">
        {benchmarks ? <BenchmarkPreviewStrip benchmarks={benchmarks.slice(0, 4)} /> : null}
      </div>
    </Section>
  )
}
```

- [ ] **Step 6: Write ApplicationsSection**

```tsx
import { Building2, Clock, Cpu, Server, Workflow, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSolutions } from '../../hooks/useSolutions'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { Grid } from '../layout/Grid'
import { FeatureCard } from '../cards/FeatureCard'

/** Typed lookup rather than dynamic import, so an unknown name in data cannot throw. */
const solutionIcons: Record<string, LucideIcon> = {
  Server,
  Building2,
  Workflow,
  Clock,
  Cpu,
  Zap,
}

export function ApplicationsSection() {
  const { data: solutions } = useSolutions()

  return (
    <Section id="solutions">
      <PageHeader
        eyebrow="Applications"
        title="Where bounded context matters"
        lede="These are the workloads AVIKRAT's architecture is being researched for. None are available for deployment yet."
      />

      <Grid cols={3} className="mt-12">
        {(solutions ?? []).map((solution) => {
          const Icon = solutionIcons[solution.icon]

          return (
            <FeatureCard
              key={solution.id}
              icon={Icon ? <Icon size={18} aria-hidden="true" /> : null}
              title={solution.title}
              description={solution.description}
            />
          )
        })}
      </Grid>
    </Section>
  )
}
```

- [ ] **Step 7: Write ResearchSection**

```tsx
import { Link } from 'react-router-dom'
import { useResearch } from '../../hooks/useResearch'
import { hiddenStateSimulator } from '../../data/research'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'
import { Grid } from '../layout/Grid'
import { ResearchCard } from '../cards/ResearchCard'
import { StatusBadge } from '../cards/StatusBadge'

export function ResearchSection() {
  const { data: topics } = useResearch()

  return (
    <Section tone="sunken" id="research">
      <PageHeader
        eyebrow="Research"
        title="What AVIKRAT is researching"
        lede="The work is at research stage. Nothing described here is a production capability."
      />

      <Grid cols={3} className="mt-12">
        {(topics ?? []).slice(0, 3).map((topic) => (
          <ResearchCard key={topic.id} topic={topic} />
        ))}
      </Grid>

      <div className="mt-8 rounded-md border border-border bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-text-primary">
            {hiddenStateSimulator.title}
          </h3>
          <StatusBadge status={hiddenStateSimulator.status} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {hiddenStateSimulator.description}
        </p>
        <p className="mt-4 text-sm text-text-muted">{hiddenStateSimulator.disclaimer}</p>
      </div>

      <p className="mt-6 text-sm">
        <Link to="/research" className="font-medium text-accent hover:text-accent-hover">
          Research direction →
        </Link>
      </p>
    </Section>
  )
}
```

- [ ] **Step 8: Write CompanySection**

```tsx
import { brand } from '../../data/brand'
import { company } from '../../data/company'
import { Section } from '../layout/Section'
import { PageHeader } from '../layout/PageHeader'

export function CompanySection() {
  return (
    <Section id="company">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <PageHeader eyebrow="Company" title={company.headline} />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary">
            {company.mission}
          </p>
          <p className="mt-4 text-sm text-text-muted">
            Based in {brand.location}. Building inference infrastructure for long-context
            and long-running AI systems.
          </p>
        </div>

        <div className="rounded-md border border-border bg-surface p-6">
          <h3 className="font-mono text-xs tracking-widest text-text-muted uppercase">
            Research philosophy
          </h3>
          <ul className="mt-5 space-y-5">
            {company.philosophy.map((item) => (
              <li key={item.id}>
                <p className="text-sm font-medium text-text-primary">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
```

- [ ] **Step 9: Write CTASection**

```tsx
import { brand } from '../../data/brand'
import { primaryCta } from '../../data/navigation'
import { Button } from '../buttons/Button'
import { Section } from '../layout/Section'
import { StatusBadge } from '../cards/StatusBadge'

interface CTASectionProps {
  title?: string
  body?: string
}

export function CTASection({
  title = brand.keyMessage,
  body = brand.supportingStatement,
}: CTASectionProps) {
  return (
    <Section tone="sunken">
      <div className="flex flex-col items-start gap-6 border-t border-border pt-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 leading-relaxed text-text-secondary">{body}</p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <Button to={primaryCta.to} size="lg">
            {primaryCta.label}
          </Button>
          <StatusBadge status={primaryCta.status} />
        </div>
      </div>
    </Section>
  )
}
```

- [ ] **Step 10: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add home page sections"
```

---

## Task 13: Contact Form

**Files:**
- Create: `src/components/forms/ContactForm.tsx`

**Interfaces:**
- Consumes: `submitInquiry(payload)`, `InquiryPayload`, `InquiryResult`, `InquiryType`, `Button`
- Produces: `ContactForm({ inquiryType, onInquiryTypeChange })` — controlled inquiry type so the Contact page selector drives the form

- [ ] **Step 1: Write ContactForm**

```tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import { submitInquiry } from '../../services/submitInquiry'
import type { InquiryPayload, InquiryResult, InquiryType } from '../../types'
import { Button } from '../buttons/Button'

const inquiryTypes: { value: InquiryType; label: string }[] = [
  { value: 'deploy', label: 'Deploy with AVIKRAT' },
  { value: 'research', label: 'Research collaboration' },
  { value: 'partnership', label: 'Strategic partnership' },
  { value: 'investor', label: 'Investor inquiry' },
  { value: 'general', label: 'General inquiry' },
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ContactFormProps {
  inquiryType: InquiryType
  onInquiryTypeChange: (value: InquiryType) => void
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

const fieldClasses =
  'min-h-11 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent'

const errorFieldClasses =
  'min-h-11 w-full rounded-md border border-status-pending bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-status-pending'

export function ContactForm({ inquiryType, onInquiryTypeChange }: ContactFormProps) {
  const [values, setValues] = useState<Omit<InquiryPayload, 'inquiryType'>>({
    name: '',
    email: '',
    organization: '',
    message: '',
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<InquiryResult | null>(null)

  function update<K extends keyof Omit<InquiryPayload, 'inquiryType'>>(
    field: K,
    value: Omit<InquiryPayload, 'inquiryType'>[K],
  ) {
    setValues((previous) => ({ ...previous, [field]: value }))
  }

  function validate(): FormErrors {
    const next: FormErrors = {}

    if (!values.name.trim()) {
      next.name = 'Enter your name.'
    }

    if (!values.email.trim()) {
      next.email = 'Enter your email address.'
    } else if (!emailPattern.test(values.email.trim())) {
      next.email = 'Enter a valid email address.'
    }

    if (!values.message.trim()) {
      next.message = 'Enter a message.'
    }

    return next
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)

    const payload: InquiryPayload = { ...values, inquiryType }

    try {
      setResult(await submitInquiry(payload))
    } catch {
      setResult({ ok: false, reference: '' })
    } finally {
      setSubmitting(false)
    }
  }

  if (result?.ok) {
    return (
      <div role="status" aria-live="polite" className="rounded-md border border-border bg-surface p-6">
        <h3 className="text-base font-semibold text-text-primary">Form received</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Your inquiry has been recorded in this session. Submissions are not yet
          transmitted to AVIKRAT — a working contact channel will be enabled in a later
          phase.
        </p>
        <p className="mt-4 font-mono text-xs text-text-muted">
          Reference {result.reference} (not a live tracking number)
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-primary">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`mt-2 ${errors.name ? errorFieldClasses : fieldClasses}`}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-sm text-status-pending">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`mt-2 ${errors.email ? errorFieldClasses : fieldClasses}`}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-sm text-status-pending">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="organization" className="block text-sm font-medium text-text-primary">
          Organization <span className="text-text-muted">(optional)</span>
        </label>
        <input
          id="organization"
          name="organization"
          type="text"
          autoComplete="organization"
          value={values.organization}
          onChange={(event) => update('organization', event.target.value)}
          className={`mt-2 ${fieldClasses}`}
        />
      </div>

      <div>
        <label htmlFor="inquiryType" className="block text-sm font-medium text-text-primary">
          Inquiry type
        </label>
        <select
          id="inquiryType"
          name="inquiryType"
          value={inquiryType}
          onChange={(event) => onInquiryTypeChange(event.target.value as InquiryType)}
          className={`mt-2 ${fieldClasses}`}
        >
          {inquiryTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-primary">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`mt-2 ${errors.message ? errorFieldClasses : fieldClasses}`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-status-pending">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send inquiry'}
        </Button>
        <p className="text-sm text-text-muted">This form is not yet connected to a backend.</p>
      </div>

      {result && !result.ok ? (
        <p role="alert" className="text-sm text-status-pending">
          Something went wrong. Please try again.
        </p>
      ) : null}
    </form>
  )
}
```

The success copy is deliberately explicit that nothing was transmitted. A form that
appears to succeed while silently discarding input is worse than one that admits it is
not connected.

- [ ] **Step 2: Verify validation manually**

Temporarily render this in `App.tsx`:

```tsx
import { useState } from 'react'
import { ContactForm } from './components/forms/ContactForm'
import type { InquiryType } from './types'

function App() {
  const [inquiryType, setInquiryType] = useState<InquiryType>('general')
  return <ContactForm inquiryType={inquiryType} onInquiryTypeChange={setInquiryType} />
}
```

Run `npm run dev` and confirm: submitting empty shows three inline errors; entering
`not-an-email` shows the email error; changing the inquiry select updates state; a valid
submit shows the pending label for ~600ms then the confirmation panel, which exposes
`role="status"`. Then restore `App.tsx` to its Task 1 content.

- [ ] **Step 3: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add validated contact form with simulated submit"
```

---

## Task 14: Home Page

**Files:**
- Create: `src/pages/Home.tsx` (replaces the Task 11 stub)

**Interfaces:**
- Consumes: all ten sections (Task 12), `useSeo`, `brand`
- Produces: default export `Home`

- [ ] **Step 1: Write src/pages/Home.tsx**

```tsx
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { HeroSection } from '../components/sections/HeroSection'
import { ProblemSection } from '../components/sections/ProblemSection'
import { TechConceptSection } from '../components/sections/TechConceptSection'
import { ComparisonSection } from '../components/sections/ComparisonSection'
import { DeploymentSection } from '../components/sections/DeploymentSection'
import { BenchmarkPreviewSection } from '../components/sections/BenchmarkPreviewSection'
import { ApplicationsSection } from '../components/sections/ApplicationsSection'
import { ResearchSection } from '../components/sections/ResearchSection'
import { CompanySection } from '../components/sections/CompanySection'
import { CTASection } from '../components/sections/CTASection'

export default function Home() {
  useSeo({
    title: 'AI inference, fundamentally more efficient',
    description: brand.supportingStatement,
    path: '/',
  })

  return (
    <>
      <HeroSection />
      <ProblemSection />
      <TechConceptSection />
      <ComparisonSection />
      <DeploymentSection />
      <BenchmarkPreviewSection />
      <ApplicationsSection />
      <ResearchSection />
      <CompanySection />
      <CTASection />
    </>
  )
}
```

- [ ] **Step 2: Verify section order against spec §5.2**

Run `npm run dev` and open `/`. Expected top to bottom: header, hero, problem,
technology concept, comparison, first deployment, benchmark preview, applications,
research, company, CTA, footer.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add Home page composing all sections in spec order"
```

---

## Task 15: Technology, Models, and QwenModel Pages

**Files:**
- Create: `src/pages/Technology.tsx`, `src/pages/Models.tsx`, `src/pages/QwenModel.tsx` (each replaces its Task 11 stub)

**Interfaces:**
- Consumes: `PageHeader`, `Section`, `Container`, `Grid`, `ModelCard`, `MetricCard`, `StatusBadge`, `DataStatusPanel`, `ArchitectureFlow`, `ComparisonDiagram`, `ProcessFlow`, `useModels`, `useModel`, `useSeo`, `brand`
- Produces: default exports `Technology`, `Models`, `QwenModel`

- [ ] **Step 1: Write Technology page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { ArchitectureFlow } from '../components/diagrams/ArchitectureFlow'
import { ComparisonDiagram } from '../components/diagrams/ComparisonDiagram'
import { ProcessFlow } from '../components/diagrams/ProcessFlow'
import { DataStatusPanel } from '../components/layout/DataStatusPanel'
import { CTASection } from '../components/sections/CTASection'

const concepts = [
  {
    title: 'Global prefill',
    description:
      'The accumulated session is processed once when it enters the model, rather than being revisited in full on every subsequent decoding step.',
  },
  {
    title: 'Compact persistent state',
    description:
      'History is compressed into a bounded representation that persists across the session without growing in proportion to the conversation.',
  },
  {
    title: 'Local recent window',
    description:
      'A small window of recent detail rides alongside the persistent state, so immediate context stays exact while the long tail stays compressed.',
  },
  {
    title: 'Efficient decoding',
    description:
      'Each token is produced against bounded state, so per-step work does not scale with total session length.',
  },
]

const researchProcess = [
  {
    title: 'Formulate',
    description:
      'State the inference problem precisely, in terms of what must be carried versus recomputed.',
  },
  {
    title: 'Prototype',
    description: 'Build the smallest system that makes the trade-off measurable.',
  },
  {
    title: 'Measure',
    description: 'Compare against a conventional baseline under identical conditions.',
  },
  {
    title: 'Publish',
    description: 'Release findings with their methodology, including what did not work.',
  },
]

export default function Technology() {
  useSeo({
    title: 'Technology',
    description: brand.supportingStatement,
    path: '/technology',
  })

  return (
    <>
      <Section>
        <PageHeader eyebrow="Technology" title="Inference architecture" lede={brand.supportingStatement} />

        <div className="mt-12 space-y-6">
          {concepts.map((concept) => (
            <div
              key={concept.title}
              className="grid gap-3 border-t border-border pt-6 md:grid-cols-3 md:gap-8"
            >
              <h2 className="text-base font-semibold text-text-primary">{concept.title}</h2>
              <p className="text-sm leading-relaxed text-text-secondary md:col-span-2">
                {concept.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">The pipeline</h2>
        <div className="mt-10">
          <ArchitectureFlow />
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">
          Against conventional inference
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-text-secondary">
          A structural comparison of how context is handled. The quantitative comparison
          follows in benchmarks once measurements are verified.
        </p>
        <div className="mt-10">
          <ComparisonDiagram />
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">
          Research status of these components
        </h2>
        <div className="mt-8 max-w-2xl">
          <DataStatusPanel
            label="Component maturity"
            status="research"
            note="These components are described at research stage. No component is available for deployment."
          />
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Research process</h2>
        <div className="mt-8">
          <ProcessFlow steps={researchProcess} />
        </div>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 2: Write Models page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { useModels } from '../hooks/useModels'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { ModelCard } from '../components/cards/ModelCard'
import { DataStatusPanel } from '../components/layout/DataStatusPanel'
import { StatusBadge } from '../components/cards/StatusBadge'

export default function Models() {
  useSeo({
    title: 'Models',
    description:
      "AVIKRAT's first model deployment will demonstrate its inference architecture using Qwen3-1.7B.",
    path: '/models',
  })

  const { data: models } = useModels()

  return (
    <>
      <Section>
        <PageHeader
          eyebrow="Models"
          title="Model deployments"
          lede="AVIKRAT applies its inference architecture to existing open-weight models. The architecture is the contribution; the base model is not."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-surface p-6">
            <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">
              Base model
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Qwen3-1.7B is an existing open-weight model. AVIKRAT uses it as a base and
              makes no claim to have trained it.
            </p>
          </div>
          <div className="rounded-md border border-accent/40 bg-surface p-6">
            <h2 className="font-mono text-xs tracking-widest text-accent uppercase">
              Inference architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              AVIKRAT is the inference architecture and infrastructure layer. It changes how
              context is carried during inference — it is not a model.
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {(models ?? []).map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Deployment status</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm text-text-secondary">Qwen3-1.7B × AVIKRAT</span>
          <StatusBadge status="pending" />
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
          The deployment is not live. No inference endpoint is available, and no playground
          is offered.
        </p>

        <div className="mt-8 max-w-2xl">
          <DataStatusPanel
            label="Deployment information"
            note="Hosting region, availability, access method, and service limits will be published when the deployment is live."
          />
        </div>
      </Section>
    </>
  )
}
```

- [ ] **Step 3: Write QwenModel page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { useModel } from '../hooks/useModel'
import { Section } from '../components/layout/Section'
import { PageHeader } from '../components/layout/PageHeader'
import { Grid } from '../components/layout/Grid'
import { MetricCard } from '../components/cards/MetricCard'
import { StatusBadge } from '../components/cards/StatusBadge'
import { DataStatusPanel } from '../components/layout/DataStatusPanel'
import { CTASection } from '../components/sections/CTASection'

const modelId = 'qwen3-1.7b'

export default function QwenModel() {
  useSeo({
    title: 'Qwen3-1.7B × AVIKRAT',
    description:
      "AVIKRAT's first model deployment will demonstrate its inference architecture using Qwen3-1.7B.",
    path: `/models/${modelId}`,
  })

  const { data: model } = useModel(modelId)

  if (!model) {
    return (
      <Section>
        <PageHeader eyebrow="Model" title="Loading deployment…" />
      </Section>
    )
  }

  return (
    <>
      <Section>
        <PageHeader eyebrow="First deployment" title={model.name} lede={model.summary} />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <StatusBadge status={model.status} />
          <span className="font-mono text-xs text-text-muted">
            Base {model.baseModel} · Architecture {model.architecture}
          </span>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-surface p-6">
            <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">
              Qwen3-1.7B
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              An existing open-weight model, used as the base. AVIKRAT did not train it.
            </p>
          </div>
          <div className="rounded-md border border-accent/40 bg-surface p-6">
            <h2 className="font-mono text-xs tracking-widest text-accent uppercase">
              AVIKRAT
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              The inference architecture applied to the base model. The contribution being
              demonstrated is the architecture, not the weights.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Specifications</h2>
        <Grid cols={2} className="mt-8">
          <MetricCard label="Parameters" metric={model.parameters} />
          <MetricCard label="Context length" metric={model.contextLength} />
        </Grid>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Performance</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          No performance figures are published. Each metric below reports as unmeasured
          until a verified result exists for both a baseline and this deployment.
        </p>

        <Grid cols={2} className="mt-8">
          <MetricCard label="Tokens / sec" metric={model.metrics.tokensPerSecond} />
          <MetricCard label="Time to first token" metric={model.metrics.ttft} />
        </Grid>

        <Grid cols={2} className="mt-6">
          <MetricCard label="Memory" metric={model.metrics.memory} />
          <MetricCard label="Inference cost" metric={model.metrics.inferenceCost} />
        </Grid>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Context scaling</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          How this deployment behaves as accumulated context grows across a session is the
          central question the architecture is being evaluated against.
        </p>

        <div className="mt-8 max-w-2xl">
          <DataStatusPanel
            label="Context scaling"
            note="Behaviour across increasing accumulated context will be reported once measured under a published methodology."
          />
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Availability</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm text-text-secondary">Inference endpoint</span>
          <StatusBadge status="pending" />
        </div>
        <div className="mt-6 max-w-2xl">
          <DataStatusPanel
            label="Access"
            note="No inference endpoint, playground, or API key is available. Access details will be published when the deployment is live."
          />
        </div>
      </Section>

      <CTASection />
    </>
  )
}
```

Note the four `MetricCard` uses for performance: `tokensPerSecond`, `ttft`, `memory`,
and `inferenceCost` all carry `status: 'pending'` with `value: null`, so all four render
the empty state. This is the intended outcome — verify that no number appears.

- [ ] **Step 4: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add Technology, Models, and QwenModel pages"
```

---

## Task 16: Benchmarks, Research, and Solutions Pages

**Files:**
- Create: `src/pages/Benchmarks.tsx`, `src/pages/Research.tsx`, `src/pages/Solutions.tsx` (each replaces its Task 11 stub)

**Interfaces:**
- Consumes: `BenchmarkCard`, `BenchmarkTable`, `ResearchCard`, `FeatureCard`, `ProcessFlow`, `PageHeader`, `Section`, `Grid`, `StatusBadge`, `DataStatusPanel`, `useBenchmarks`, `useResearch`, `useSolutions`, `useSeo`, `brand`, `hiddenStateSimulator`, `CTASection`
- Produces: default exports `Benchmarks`, `Research`, `Solutions`

- [ ] **Step 1: Write Benchmarks page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { useBenchmarks } from '../hooks/useBenchmarks'
import { brand } from '../data/brand'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { Grid } from '../components/layout/Grid'
import { BenchmarkCard } from '../components/benchmark/BenchmarkCard'
import { BenchmarkTable } from '../components/benchmark/BenchmarkTable'
import { CTASection } from '../components/sections/CTASection'

export default function Benchmarks() {
  useSeo({
    title: 'Benchmarks',
    description:
      'Comparative inference metrics for AVIKRAT. Figures are published only once both a baseline and an AVIKRAT measurement are verified.',
    path: '/benchmarks',
  })

  const { data: benchmarks } = useBenchmarks()

  return (
    <>
      <Section>
        <PageHeader
          eyebrow="Benchmarks"
          title="Benchmarks"
          lede="Every metric below reports as unmeasured until both a baseline and an AVIKRAT result have been verified. Placeholder states are shown deliberately — an empty measurement is more useful than an unverified number."
        />

        <div className="mt-12">
          {benchmarks ? <BenchmarkTable benchmarks={benchmarks} /> : null}
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Metrics</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          Six metrics are tracked. Each is measured against a conventional inference
          baseline under identical conditions.
        </p>

        <Grid cols={3} className="mt-10">
          {(benchmarks ?? []).map((benchmark) => (
            <BenchmarkCard key={benchmark.id} benchmark={benchmark} />
          ))}
        </Grid>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Methodology</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-secondary">
          Benchmark methodology will be published alongside the first results, including
          hardware, sequence lengths, sampling parameters, and how the baseline was
          configured. Results without a reproducible methodology will not be published.
        </p>

        <p className="mt-6 max-w-2xl border-l-2 border-border-strong pl-4 text-sm text-text-muted">
          {brand.keyMessage}
        </p>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 2: Write Research page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { useResearch } from '../hooks/useResearch'
import { hiddenStateSimulator } from '../data/research'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { Grid } from '../components/layout/Grid'
import { ResearchCard } from '../components/cards/ResearchCard'
import { ProcessFlow } from '../components/diagrams/ProcessFlow'
import { StatusBadge } from '../components/cards/StatusBadge'
import { CTASection } from '../components/sections/CTASection'

const approach = [
  {
    title: 'Observation',
    description:
      'Measure how per-step cost and memory behave as accumulated context grows in conventional inference.',
  },
  {
    title: 'Hypothesis',
    description:
      'Most of that cost comes from revisiting context rather than from the generation itself.',
  },
  {
    title: 'Prototype',
    description:
      'Build a persistent state representation and test what compression costs in output quality.',
  },
  {
    title: 'Evaluation',
    description:
      'Compare output quality and resource use against full-context inference under identical inputs.',
  },
]

export default function Research() {
  useSeo({
    title: 'Research',
    description:
      'AVIKRAT research direction: long-context inference, persistent hidden state, state compression, efficient decoding, and memory-efficient AI. All work is at research stage.',
    path: '/research',
  })

  const { data: topics } = useResearch()

  return (
    <>
      <Section>
        <PageHeader
          eyebrow="Research"
          title="Research direction"
          lede="AVIKRAT's work is at research stage. Nothing on this page is a production capability, and nothing is available for deployment."
        />

        <Grid cols={3} className="mt-12">
          {(topics ?? []).map((topic) => (
            <ResearchCard key={topic.id} topic={topic} />
          ))}
        </Grid>
      </Section>

      <Section tone="sunken">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">{hiddenStateSimulator.title}</h2>
          <StatusBadge status={hiddenStateSimulator.status} />
        </div>

        <p className="mt-2 font-mono text-xs text-text-muted">{hiddenStateSimulator.phase}</p>
        <p className="mt-5 max-w-3xl leading-relaxed text-text-secondary">
          {hiddenStateSimulator.description}
        </p>

        <p className="mt-6 rounded-md border border-dashed border-border-strong bg-surface p-5 text-sm text-text-muted">
          {hiddenStateSimulator.disclaimer}
        </p>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Approach</h2>
        <div className="mt-8">
          <ProcessFlow steps={approach} />
        </div>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 3: Write Solutions page**

```tsx
import { Building2, Clock, Cpu, Server, Workflow, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { useSolutions } from '../hooks/useSolutions'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { StatusBadge } from '../components/cards/StatusBadge'
import { CTASection } from '../components/sections/CTASection'

const solutionIcons: Record<string, LucideIcon> = {
  Server,
  Building2,
  Workflow,
  Clock,
  Cpu,
  Zap,
}

export default function Solutions() {
  useSeo({
    title: 'Solutions',
    description:
      'Workloads AVIKRAT is researching: AI infrastructure, enterprise AI, AI agents, long-running AI, edge AI, and real-time AI. None are available for deployment yet.',
    path: '/solutions',
  })

  const { data: solutions } = useSolutions()

  return (
    <>
      <Section>
        <PageHeader
          eyebrow="Solutions"
          title="Solutions"
          lede="These are potential applications of AVIKRAT's architecture. They describe where the research is aimed, not what is currently available."
        />

        <div className="mt-12 space-y-6">
          {(solutions ?? []).map((solution) => {
            const Icon = solutionIcons[solution.icon]

            return (
              <article
                key={solution.id}
                className="rounded-md border border-border bg-surface p-6 lg:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {Icon ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface-raised text-accent">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    ) : null}
                    <h2 className="text-lg font-semibold text-text-primary">{solution.title}</h2>
                  </div>
                  <StatusBadge status={solution.status} />
                </div>

                <p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">
                  {solution.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {solution.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-sm border border-border bg-surface-raised px-2.5 py-1 text-sm text-text-secondary"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 4: Verify no numbers leak**

Run `npm run dev` and open `/benchmarks` and `/models/qwen3-1.7b`. Confirm every metric
shows a "Coming soon" or "Research stage" state and that no bar chart, percentage,
latency figure, or context length is visible anywhere.

- [ ] **Step 5: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add Benchmarks, Research, and Solutions pages"
```

---

## Task 17: Company, Resources, and Contact Pages

**Files:**
- Create: `src/pages/Company.tsx`, `src/pages/Resources.tsx`, `src/pages/Contact.tsx` (each replaces its Task 11 stub)

**Interfaces:**
- Consumes: `company`, `resources`, `ContactForm`, `PageHeader`, `Section`, `Container`, `StatusBadge`, `DataStatusPanel`, `useSeo`, `brand`, `Button`
- Produces: default exports `Company`, `Resources`, `Contact`

- [ ] **Step 1: Write Company page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { company } from '../data/company'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { StatusBadge } from '../components/cards/StatusBadge'
import { DataStatusPanel } from '../components/layout/DataStatusPanel'
import { CTASection } from '../components/sections/CTASection'

export default function Company() {
  useSeo({
    title: 'Company',
    description: company.headline,
    path: '/company',
  })

  return (
    <>
      <Section>
        <PageHeader eyebrow="Company" title={company.headline} />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">
              Mission
            </h2>
            <p className="mt-3 leading-relaxed text-text-secondary">{company.mission}</p>
          </div>
          <div>
            <h2 className="font-mono text-xs tracking-widest text-text-muted uppercase">
              Vision
            </h2>
            <p className="mt-3 leading-relaxed text-text-secondary">{company.vision}</p>
          </div>
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Research philosophy</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {company.philosophy.map((item) => (
            <div key={item.id} className="rounded-md border border-border bg-surface p-6">
              <h3 className="text-base font-semibold text-text-primary">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Company story</h2>
        <div className="mt-8 max-w-3xl space-y-5">
          {company.story.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-text-secondary">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">Team</h2>
          <StatusBadge status={company.team.status} />
        </div>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary">
          {company.team.note}
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {company.team.roles.map((role) => (
            <div key={role.id} className="rounded-md border border-border bg-surface p-6">
              <h3 className="text-base font-semibold text-text-primary">{role.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {role.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-2xl">
          <DataStatusPanel
            label="Team details"
            note="Individual team members are not listed until AVIKRAT chooses to publish them."
          />
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold tracking-tight">Location</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-text-secondary">
          {brand.name} is based in {company.location}. {brand.description}
        </p>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 2: Write Resources page**

```tsx
import { useSeo } from '../hooks/useSeo'
import { resources } from '../data/resources'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { StatusBadge } from '../components/cards/StatusBadge'
import { DataStatusPanel } from '../components/layout/DataStatusPanel'
import { CTASection } from '../components/sections/CTASection'

const kindLabels: Record<string, string> = {
  paper: 'Paper',
  note: 'Note',
  documentation: 'Documentation',
  link: 'Link',
}

export default function Resources() {
  useSeo({
    title: 'Resources',
    description:
      'Papers, notes, and documentation from AVIKRAT. Entries are published as they become available.',
    path: '/resources',
  })

  return (
    <>
      <Section>
        <PageHeader
          eyebrow="Resources"
          title="Resources"
          lede="Papers, working notes, and documentation from AVIKRAT. Entries appear here as they are published."
        />

        <div className="mt-12 space-y-4">
          {resources.map((resource) => (
            <article
              key={resource.id}
              className="rounded-md border border-border bg-surface p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
                    {kindLabels[resource.kind] ?? resource.kind}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-text-primary">
                    {resource.title}
                  </h2>
                </div>
                <StatusBadge status={resource.status} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {resource.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="sunken">
        <h2 className="text-2xl font-semibold tracking-tight">Availability</h2>
        <div className="mt-8 max-w-2xl">
          <DataStatusPanel
            label="Downloads and publications"
            note="No papers or documents are downloadable yet. Entries are listed so the intended publication set is visible."
          />
        </div>
      </Section>

      <CTASection />
    </>
  )
}
```

- [ ] **Step 3: Write Contact page**

```tsx
import { useState } from 'react'
import { useSeo } from '../hooks/useSeo'
import { brand } from '../data/brand'
import { PageHeader } from '../components/layout/PageHeader'
import { Section } from '../components/layout/Section'
import { ContactForm } from '../components/forms/ContactForm'
import type { InquiryType } from '../types'

const inquiryOptions: { value: InquiryType; label: string }[] = [
  { value: 'deploy', label: 'Deploy with AVIKRAT' },
  { value: 'research', label: 'Research collaboration' },
  { value: 'partnership', label: 'Strategic partnership' },
  { value: 'investor', label: 'Investor inquiry' },
  { value: 'general', label: 'General inquiry' },
]

export default function Contact() {
  useSeo({
    title: 'Contact',
    description: `Contact ${brand.name} about deployments, research collaboration, partnerships, or investment.`,
    path: '/contact',
  })

  const [inquiryType, setInquiryType] = useState<InquiryType>('general')

  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <PageHeader
            eyebrow="Contact"
            title="Contact"
            lede={`Get in touch with ${brand.name} about deployments, research, partnerships, or investment.`}
          />

          <div className="mt-8">
            <label
              htmlFor="inquiry-topic"
              className="block text-sm font-medium text-text-primary"
            >
              What is this about?
            </label>
            <select
              id="inquiry-topic"
              value={inquiryType}
              onChange={(event) => setInquiryType(event.target.value as InquiryType)}
              className="mt-2 min-h-11 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:border-accent"
            >
              {inquiryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-sm text-text-muted">
              Selecting a topic preselects it in the form.
            </p>
          </div>

          <div className="mt-8 rounded-md border border-dashed border-border-strong bg-surface-raised p-5">
            <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
              Status
            </p>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              This form is a frontend demonstration. Submissions are not transmitted and
              nothing is stored. A working contact channel will be enabled in a later
              phase.
            </p>
          </div>
        </div>

        <div>
          <ContactForm inquiryType={inquiryType} onInquiryTypeChange={setInquiryType} />
        </div>
      </div>
    </Section>
  )
}
```

The page owns `inquiryType`, so changing the topic selector above updates the form's
select immediately — `ContactForm` is fully controlled (Task 13).

- [ ] **Step 4: Verify and commit**

```bash
npm run typecheck && npm run lint && npm run build
git add -A
git commit -m "feat: add Company, Resources, and Contact pages"
```

---

## Task 18: Final Verification and Audit

**Files:**
- Modify: only files where an audit check fails

**Interfaces:**
- Consumes: everything from Tasks 1–17
- Produces: verified build satisfying all 13 acceptance criteria in spec §12

- [ ] **Step 1: Run the full gate**

```bash
npm run typecheck && npm run lint && npm run build
```

Expected: all three pass.

- [ ] **Step 2: Audit for fabricated numbers**

```bash
grep -rniE "[0-9]+(\.[0-9]+)?\s*(%|x cheaper|ms latency|tokens/sec|GB|×)" src/ || echo "no numeric performance claims found"
grep -rniE "unlimited context|constant memory|90%|india.s first|state of the art|revolutionary" src/ || echo "no prohibited claims found"
```

Expected: both commands print their "no … found" message. Investigate any hit and
remove or reword it.

- [ ] **Step 3: Audit for token violations**

```bash
grep -rnE "(bg|text|border)-(gray|slate|zinc|neutral|stone|red|orange|amber|yellow|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]" src/ || echo "no raw palette utilities"
grep -rnE "bg-\[#|text-\[#|border-\[#" src/ || echo "no arbitrary hex values"
grep -rn "framer-motion\|gsap\|react-helmet\|@tanstack" src/ package.json || echo "no excluded libraries"
grep -rn "fetch(\|axios\|localStorage" src/ || echo "no network or storage calls"
```

Expected: all four print their confirmation.

- [ ] **Step 4: Verify runtime dependency count**

```bash
node -e "console.log(Object.keys(require('./package.json').dependencies))"
```

Expected: exactly `react`, `react-dom`, `react-router-dom`, `lucide-react`.

- [ ] **Step 5: Verify routes and headings manually**

Run `npm run dev`. Visit all eleven routes including a bogus path. For each, confirm
via DevTools that there is exactly one `<h1>`, that `<h2>`s mark each section, and that
`document.title` is unique per page. Confirm the canonical link updates per route.

- [ ] **Step 6: Verify responsive behaviour**

At 375px, 768px, 1280px, and 1440px confirm: no horizontal scrollbar; the nav is a
menu below 1024px and inline above; the architecture flow stacks then lays out as a row;
the benchmark table is a table on desktop and stacked cards on mobile; every touch
target is at least 44px.

- [ ] **Step 7: Verify accessibility manually**

Tab from page load: the skip link appears first and jumps to `#main`. Every interactive
element shows a focus ring. Open the mobile menu with the keyboard, confirm focus is
trapped, Escape closes it, and focus returns to the trigger. Submit the contact form
empty and confirm errors are announced and linked. Confirm status badges read as text,
not colour alone.

- [ ] **Step 8: Verify reduced motion**

With the OS setting "reduce motion" enabled, reload and confirm no transitions animate.

- [ ] **Step 9: Commit any fixes from the audit**

```bash
git add -A
git commit -m "fix: address audit findings" || echo "no audit fixes needed"
```

If the commit fails because there is nothing to commit, that is the expected clean result.