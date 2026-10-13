# AVIKRAT Frontend Foundation — Design Spec

- **Date:** 2026-10-04
- **Phase:** 1 of N (frontend-only foundation)
- **Status:** Approved design, pending implementation
- **Project root:** `AVIKRAT 2.0/` (fresh git repo, branch `main`)

---

## 1. Purpose

Build the frontend foundation for AVIKRAT, an India-based deep-tech AI inference
infrastructure company researching an inference architecture for making long-context
and long-running AI systems more memory- and compute-efficient.

Phase 1 establishes the React + TypeScript application, routing, page structure,
component architecture, data layer, responsive layout foundation, placeholder content,
and the integration points where a backend will later attach.

**Phase 1 ships no backend.** Every value that would require measurement renders in an
explicit empty state, never as a fabricated number.

### 1.1 Brand

| Property          | Value                                             |
| ----------------- | ------------------------------------------------- |
| Company           | AVIKRAT                                           |
| Tagline           | प्रज्ञाया नवीनं रूपम्                                 |
| Core positioning  | AI inference, fundamentally more efficient.        |
| Supporting line   | AVIKRAT is building inference infrastructure that changes how AI systems carry context — reducing the memory and compute burden of long-running workloads. |
| Key message       | Long context shouldn't require growing infrastructure. |

### 1.2 Tone constraints

Should read as: an AI research laboratory, a deep-tech infrastructure company, a
systems engineering company, a technically credible startup.

Must not read as: a generic AI SaaS product, a chatbot interface, a futuristic gaming
site, a Web3/crypto site, or an AI-generated visual showcase.

Design drivers: technical credibility, precision, minimalism, strong typography,
excellent spacing, data visualization, technical diagrams, real engineering aesthetics,
premium but restrained.

### 1.3 Prohibited content

**Imagery — do not use:** AI-generated hero images, robots, human or AI faces,
neural-network stock graphics, glowing brains, generic futuristic 3D objects, random
particles, excessive gradients, overly animated backgrounds. Build visuals from CSS,
SVG, typography, diagrams, grids, borders, and geometric elements.

**Claims — must not appear until backed by verified benchmark data:** "90% cheaper",
"unlimited context", "constant memory", "India's first AI infrastructure company",
and any other quantified performance or superlative claim. Claim text is stored as
data (§6) precisely so it can be revised in one place when benchmarks land.

### 1.4 First deployment

`Qwen3-1.7B × AVIKRAT`. The distinction is load-bearing and must be visible in the UI:

- **Qwen3-1.7B** — an existing open-weight model. AVIKRAT does not claim to have
  trained it.
- **AVIKRAT** — the inference architecture and infrastructure layer applied to it.

Status is `Coming soon`. The deployment is not live.

---

## 2. Scope

### 2.1 In scope

- Vite + React 19 + TypeScript project, Tailwind CSS v4, React Router, Lucide React
- Route table for 10 pages (§5)
- Reusable component library (§7)
- Typed static data layer with a status-driven empty-state contract (§6)
- SVG/CSS technical diagrams for the architecture and comparison visuals (§7.6)
- Responsive layout system with intentional mobile treatment (§8)
- SEO metadata hook, semantic HTML, heading hierarchy (§9)
- Keyboard navigation, accessible controls, focus management, contrast (§10)
- Integration seams for the Phase 2 backend (§11)

### 2.2 Out of scope — explicitly not built in Phase 1

Backend, database, authentication, user accounts, model inference APIs, AI API
integrations, payment systems, admin dashboard, server-side functionality, real model
hosting, real benchmark API, any external backend dependency.

Also out of scope: automated tests and a test runner, analytics/telemetry,
internationalization, dark-mode toggle, CMS integration, CI/CD configuration.

---

## 3. Stack

| Concern            | Choice                    | Rationale |
| ------------------ | ------------------------- | --------- |
| Build              | Vite                      | Requested; fastest HMR, minimal config. |
| UI                 | React 19 + TypeScript     | Requested. Strict mode on. |
| Styling            | Tailwind CSS v4           | CSS-first `@theme`; theming becomes a values-only swap. |
| Routing            | `react-router-dom` v7     | Requested. |
| Icons              | `lucide-react`            | Requested. Tree-shakeable. |
| Lint               | ESLint 9 flat config      | Ships with the Vite template. |

Runtime dependency count is exactly four: `react`, `react-dom`, `react-router-dom`,
`lucide-react`. Tailwind is a build-time dependency.

**Deliberately excluded:** `react-helmet-async` (SEO handled by a ~40-line local hook,
§9.2), Framer Motion / GSAP (CSS transitions only), a component library (hand-rolled
primitives give the restrained aesthetic without fighting defaults), TanStack Query
(Phase 2, and only if the service layer proves insufficient), any charting library
(bars and diagrams are hand-built SVG).

---

## 4. Architecture

### 4.1 Layering

```
types  →  data  →  services  →  hooks  →  components  →  pages
 (contracts) (records) (async facade) (view state) (presentation) (composition)
```

Dependencies flow strictly left to right. `types` imports nothing. `data` imports
types. `services` imports types and data. `hooks` import services and types.
Components import hooks, data types, and other components. Pages compose components.

No component imports a **domain record** (`models`, `benchmarks`, `research`,
`solutions`) directly for values it renders — it goes through a hook, so the eventual
data source is swappable without touching the view layer.

**Exception: static site configuration.** `brand.ts` and `navigation.ts` hold site
identity and chrome, which will never become remote data, so components import them
directly. Keeping them under `data/` still satisfies the goal behind criterion 13 —
brand and claim copy is changed in one file, never scattered through components.

### 4.2 Data access strategy (decided)

Components do **not** import static records directly. They call async functions from
`src/services/`, which currently resolve static data and are the designated seam for
Phase 2 `fetch` calls.

```ts
// src/services/models.ts
export async function getModels(): Promise<Model[]> {
  // Phase 2: replace body with fetch('/api/models').then(r => r.json())
  return models
}
```

**Why this and not the alternatives.** Direct static imports are fewer files but force
every consuming component to change when the API lands, and provide nowhere to hold
loading or error state. A mock REST client over a fake `fetch` is closest to the final
shape but is throwaway infrastructure that gets deleted anyway. The service facade
costs one small file per domain, models loading and error states that the UI can render
for real later, and confines the Phase 2 rewrite to one directory.

### 4.3 Folder structure

```
AVIKRAT 2.0/
├── docs/
│   └── superpowers/specs/
├── public/
├── src/
│   ├── assets/
│   │   ├── logo/          # SVG wordmark + mark
│   │   ├── icons/         # any custom SVG beyond Lucide
│   │   └── images/        # intentionally near-empty; no stock imagery
│   ├── components/
│   │   ├── benchmark/
│   │   ├── buttons/
│   │   ├── cards/
│   │   ├── diagrams/
│   │   ├── footer/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── navigation/
│   │   └── sections/
│   ├── data/
│   │   ├── benchmarks.ts
│   │   ├── brand.ts
│   │   ├── company.ts
│   │   ├── models.ts
│   │   ├── navigation.ts
│   │   ├── research.ts
│   │   ├── resources.ts
│   │   └── solutions.ts
│   ├── hooks/
│   │   ├── useAsync.ts
│   │   ├── useModel.ts
│   │   ├── useModels.ts
│   │   ├── useSeo.ts
│   │   └── useBenchmarks.ts
│   ├── pages/
│   │   ├── Benchmarks.tsx
│   │   ├── Company.tsx
│   │   ├── Contact.tsx
│   │   ├── Home.tsx
│   │   ├── Models.tsx
│   │   ├── NotFound.tsx
│   │   ├── QwenModel.tsx
│   │   ├── Research.tsx
│   │   ├── Resources.tsx
│   │   ├── Solutions.tsx
│   │   └── Technology.tsx
│   ├── routes/
│   │   └── index.tsx
│   ├── services/
│   │   ├── benchmarks.ts
│   │   ├── models.ts
│   │   ├── research.ts
│   │   ├── solutions.ts
│   │   └── submitInquiry.ts
│   ├── styles/
│   │   ├── index.css      # Tailwind import + @theme tokens
│   │   └── theme.css      # semantic token values
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
└── tsconfig.json
```

`routes/` holds the route table separately from `App.tsx` so `App.tsx` stays a thin
composition root. `types/` is a single file in Phase 1; split it if it outgrows
readability.

### 4.4 Entry points

`main.tsx` creates the React root and renders `<App/>` in `StrictMode`.
`App.tsx` mounts `BrowserRouter` and renders the route table inside `RootLayout`.
Router-level concerns (scroll restoration) live in `routes/index.tsx`.

---

## 5. Routes

| Path                | Page          | H1                                          |
| ------------------- | ------------- | ------------------------------------------- |
| `/`                 | Home          | AVIKRAT — AI inference, fundamentally more efficient. |
| `/technology`       | Technology    | Inference architecture                     |
| `/models`           | Models        | Models                                     |
| `/models/qwen3-1.7b`| QwenModel     | Qwen3-1.7B × AVIKRAT                       |
| `/benchmarks`       | Benchmarks    | Benchmarks                                 |
| `/research`         | Research      | Research                                   |
| `/solutions`        | Solutions     | Solutions                                  |
| `/company`          | Company       | Company                                    |
| `/resources`        | Resources     | Resources                                  |
| `/contact`          | Contact       | Contact                                    |
| `*`                 | NotFound      | Page not found                             |

URLs are lowercase, hyphenated, and meaningful. `/models/qwen3-1.7b` is a static path in
Phase 1; it moves behind a `:modelId` param only when a second model exists, at which
point `QwenModel` becomes a lookup by id with a not-found branch.

### 5.1 Navigation

Items: Technology, Models, Benchmarks, Research, Solutions, Company. Resources and
Contact are reachable from the footer and mobile menu but stay out of the primary
desktop bar to keep it at six items.

Primary CTA: **"Try AVIKRAT"** — links to `/models/qwen3-1.7b` and renders a
"Coming soon" badge. It does not point at a dead `#`, does not imply a working
inference endpoint, and does not open a playground.

### 5.2 Home page sections

In order: `Header` → hero → problem → AVIKRAT technology concept → traditional vs
AVIKRAT → first deployment (Qwen3-1.7B) → benchmark preview → applications/solutions →
research → company/India → CTA → `Footer`.

---

## 6. Data model

### 6.1 Contracts (`src/types/index.ts`)

```ts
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
  baseModel: string
  parameters: Metric
  status: DataStatus
  contextLength: Metric
  benchmarkStatus: DataStatus
  summary: string
}

export interface Benchmark {
  id: string
  metric: string
  description: string
  unit: string | null
  baseline: number | null
  avikrat: number | null
  status: DataStatus
  category: 'memory' | 'cost' | 'throughput' | 'latency' | 'context' | 'quality'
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
  icon: string          // Lucide icon name
  status: DataStatus
  capabilities: string[]
}
```

### 6.2 The empty-state contract

This is the mechanism that prevents fabricated numbers. A component may only render a
value when `status === 'available'` **and** the value is non-null. Otherwise it renders
the shared empty state: the metric label, a muted "Coming soon", and — for research
items — a "Research stage" badge.

```tsx
<MetricCard label="Time to first token" metric={model.metrics.ttft} />
```

`MetricCard` decides how to render; no page passes hardcoded numbers. Every benchmark
value in Phase 1 is `null` with status `pending` or `research`, so an empty state is the
only reachable rendering and no number can be invented by accident.

### 6.3 Data files

`models.ts` (one record: Qwen3-1.7B, `status: 'pending'`), `benchmarks.ts` (six records,
all values `null`), `research.ts` (six topics plus the Hidden State Simulator entry at
status `research`), `solutions.ts` (six records), `company.ts` (mission, vision, research
philosophy, story, team placeholder), `brand.ts` (company name, tagline
`प्रज्ञाया नवीनं रूपम्`, positioning line, supporting statement, key message, site
description — the single origin for all brand and claim copy, satisfying acceptance
criterion 13), `navigation.ts` (nav items, CTA label and target, footer groups),
`resources.ts` (placeholder entries — papers, notes, links; all marked as forthcoming).

Research framing is explicit: the Hidden State Simulator is a proof of concept at
research stage and is never presented as production technology. Solution pages describe
potential applications and carry `status: 'pending'`; none claim availability.

---

## 7. Component inventory

All components live under `src/components/` and are presentational — they receive data
as props and own no fetching.

### 7.1 Layout — `components/layout/`
`RootLayout` (header + `<main id="main">` + `<Outlet/>` + footer, owns the
skip-to-content link), `Container` (max-width + responsive gutters), `Section`
(vertical rhythm + optional tone variant), `PageHeader` (eyebrow / H1 / lede /
breadcrumb), `Grid` (responsive column helper), `DataStatusPanel` (the shared
empty-state panel used wherever a value is not yet measured).

### 7.2 Navigation — `components/navigation/`
`Header` (logo, nav, CTA, mobile trigger), `NavLinkItem` (active state from React
Router's `NavLink`, `aria-current`), `MobileMenu` (focus-trapped dialog, Escape to
close, body scroll lock, returns focus to the trigger).

### 7.3 Footer — `components/footer/`
`Footer` (wordmark, tagline, link groups from `navigation.ts`, contact line, legal row).

### 7.4 Buttons — `components/buttons/`
`Button` with variants `primary` / `secondary` / `ghost` and sizes `sm` / `md` / `lg`.
Polymorphic: renders a router `Link` when `to` is set, an `<a>` when `href` is set,
otherwise a `<button>`. Always sets an explicit `type` on the button case.

### 7.5 Cards — `components/cards/`
`FeatureCard`, `MetricCard`, `ModelCard`, `ResearchCard`, `StatusBadge`.
`StatusBadge` maps `DataStatus` to label and tone: `available` → "Available",
`pending` → "Coming soon", `research` → "Research stage".

### 7.6 Diagrams — `components/diagrams/`
Hand-authored SVG with `viewBox` and `preserveAspectRatio`, no images.

- `ArchitectureFlow` — the five-stage chain:
  LONG CONTEXT (history + current) → GLOBAL PREFILL → COMPACT PERSISTENT STATE +
  LOCAL / RECENT WINDOW → EFFICIENT INFERENCE → NEXT TOKEN. Renders as a connected
  stage chain with labelled arrows on desktop and as vertically stacked stages on
  mobile.
- `ComparisonDiagram` — two parallel paths, traditional inference (full context
  re-processed each step, growing state) against AVIKRAT (global prefill once, then
  compact persistent state + local window). Qualitative only: growth is shown as
  relative geometry, never as an axis with fabricated tick values.
- `ProcessFlow` — generic labelled step chain reused by Research and Company.

### 7.7 Benchmark — `components/benchmark/`
`BenchmarkCard` (metric, unit, baseline, avikrat, status), `BenchmarkComparison`
(paired horizontal bars; renders the empty state unless both values are non-null),
`BenchmarkPreviewStrip` (compact four-metric row for Home), `BenchmarkTable`
(a11y `<table>` on desktop, stacked definition list below the `md` breakpoint).

### 7.8 Sections — `components/sections/`
`HeroSection`, `ProblemSection`, `TechConceptSection`, `ComparisonSection`,
`DeploymentSection`, `BenchmarkPreviewSection`, `ApplicationsSection`,
`ResearchSection`, `CompanySection`, `CTASection`.

### 7.9 Forms — `components/forms/`
`ContactForm` — controlled inputs for name, email, organization, and an inquiry-type
`select` covering Deploy with AVIKRAT, Research collaboration, Strategic partnership,
Investor inquiry, General inquiry; plus a message textarea. Client-side required and
email-format validation with inline errors wired via `aria-describedby` and
`aria-invalid`. Submit calls `submitInquiry()`, which resolves to a placeholder
confirmation after a short delay. **It performs no network request** and stores nothing.
A visibly non-functional form is a submission dead end, so the submit control carries a
"Form not yet connected" hint and the confirmation copy says a real channel will be
enabled in a later phase.

---

## 8. Responsive strategy

Breakpoints are Tailwind defaults (`sm 640`, `md 768`, `lg 1024`, `xl 1280`).

Mobile is a designed layout, not a squeezed desktop:

| Concern            | Desktop                        | Mobile                              |
| ------------------ | ------------------------------ | ----------------------------------- |
| Navigation         | Horizontal bar, 6 items + CTA | Menu button → full-screen dialog    |
| ArchitectureFlow   | Horizontal connected stages    | Vertically stacked stages           |
| ComparisonDiagram  | Two parallel columns           | Stacked, traditional above AVIKRAT  |
| Benchmark grid     | 3 columns                      | 1 column                            |
| Benchmark table    | Semantic `<table>`             | Stacked definition list             |
| Section rhythm     | 96–128px vertical padding      | 56–64px                             |
| Diagrams           | Fixed aspect via `viewBox`     | Full-bleed within gutters           |

Rules: touch targets ≥ 44px; no horizontal scroll at 320px; diagrams scale by `viewBox`
rather than per-breakpoint duplication; long identifiers such as `Qwen3-1.7B` use
`break-words`; prose is capped at a 65–75ch measure.

---

## 9. Design tokens and SEO

### 9.1 Tokens

Phase 1 establishes the token **system** and defers the visual direction. `theme.css`
defines semantic values only — never raw palette names:

```
--color-surface, --color-surface-raised, --color-border, --color-border-strong,
--color-text-primary, --color-text-muted, --color-accent, --color-accent-contrast,
--color-status-available, --color-status-pending, --color-status-research,
--font-sans, --font-mono, --spacing-section, --radius-*
```

`index.css` maps them into Tailwind v4's `@theme`. Components reference only semantic
utilities (`bg-surface`, `text-text-muted`, `border-border`). The neutral placeholder
values that ship now are replaced by editing `theme.css` alone when the visual direction
arrives — no component changes.

Values chosen for Phase 1 are deliberately plain: neutral surfaces, a single restrained
accent, a system font stack, near-zero motion. Nothing here is a design decision meant
to survive.

### 9.2 SEO

`useSeo({ title, description, path, ogType })` sets `document.title`, `meta[name=description]`,
`meta[name=robots]`, Open Graph (`og:title`, `og:description`, `og:type`, `og:url`,
`og:site_name`), Twitter card, and `<link rel="canonical">` via the DOM. Static
defaults live in `index.html`. This avoids adding `react-helmet-async` for what is a
single-page-app document-head concern.

Per page: one `<h1>`, `<h2>` per section, `<h3>` within, semantic `<header>`,
`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, landmark labelling, and a
descriptive `<title>` of the form "Page — AVIKRAT".

---

## 10. Accessibility

- Semantic HTML first; ARIA only where semantics fall short
- Visible `:focus-visible` ring on every interactive element; skip-to-content link
- `MobileMenu` traps focus, closes on Escape, restores focus to its trigger, and
  hides the rest of the page from assistive tech while open
- Body text and interactive labels meet WCAG AA contrast; status is never conveyed by
  colour alone — badges pair tone with text
- All SVG diagrams carry `role="img"` and an `aria-label`; decorative SVG is
  `aria-hidden`
- Form inputs have real `<label>`s, `aria-invalid`, and errors linked by
  `aria-describedby`; the status region announces submission outcome via
  `aria-live="polite"`
- Motion is limited to CSS transitions under 200ms and is disabled under
  `prefers-reduced-motion`
- Full keyboard operability; visible focus is never removed without a replacement

---

## 11. Phase 2 integration points

Seams built now so the backend attaches without UI rework:

| Phase 2 capability      | Seam                                          |
| ----------------------- | --------------------------------------------- |
| Model inference API     | `services/models.ts`, `services/submitInquiry.ts` bodies |
| Live model status       | `Model.status`; `StatusBadge` already renders all three states |
| Benchmark API           | `services/benchmarks.ts`; `BenchmarkCard` reads `status` + nullable values |
| Playground              | `tryAvikrat` CTA — swap target in one place; `ContactForm` and `Button` already cover the interaction |
| Authentication          | `RootLayout` owns the header slot where an account menu appears |
| User accounts           | Same header slot, plus a route-group branch |
| API keys                | `/company` and `/resources` already have card grids for docs-style content |
| Usage metrics           | `BenchmarkCard` and `MetricCard` are the render target |
| Deployment info         | `QwenModel` sections are data-driven from the `Model` record |

`useAsync` returns `{ data, error, loading }` so loading skeletons and error states are
available the moment a real call replaces the static body.

---

## 12. Acceptance criteria

1. `npm install && npm run build` succeeds with no TypeScript errors.
2. `npm run lint` passes clean.
3. All 11 routes render, and every nav item and internal link resolves.
4. No fabricated performance number appears anywhere in the UI; every unmeasured value
   renders the shared empty state.
5. Qwen3-1.7B and AVIKRAT are visually distinguished as base model versus architecture
   on `/models` and `/models/qwen3-1.7b`.
6. "Try AVIKRAT" resolves to `/models/qwen3-1.7b` with a Coming soon badge — no dead
   link, no implied live endpoint.
7. Hidden State Simulator is labelled proof of concept / research stage.
8. Layouts are intentional at 375px, 768px, 1280px, and 1440px with no horizontal
   scroll and no clipped content.
9. Keyboard-only traversal reaches every interactive element; mobile menu traps and
   restores focus.
10. Every page has a unique `<title>`, meta description, and canonical URL.
11. Contact form validates inline and confirms without a network request.
12. Runtime dependencies are exactly `react`, `react-dom`, `react-router-dom`,
    `lucide-react`.
13. All brand and claim copy originates in `src/data/`, not hardcoded in components.

---

## 13. Risks and mitigations

| Risk | Mitigation |
| ---- | ---------- |
| Placeholder numbers leak in as real data later | `status` + nullable `value` contract; no number is hardcoded in a component |
| Visual pass requires touching every component | Semantic tokens only; retheme by editing `theme.css` |
| SEO without a head-management library misses an edge case | Single `useSeo` hook owns all head writes; one place to extend |
| Phase 2 service swap leaks async states into the UI | `useAsync` already returns loading/error; components stay presentational |
| Scope creep into Phase 2 concerns | §2.2 is explicit; anything not listed there needs a new decision |
| Mobile treated as a shrink-to-fit afterthought | §8 specifies a distinct mobile treatment per component |

---

## 14. Decisions deferred to the next instruction

Visual theme: color palette, typography pairing and scale, surface treatment, border
and radius language, motion character, dark-mode stance, and the final aesthetic
judgment. Phase 1 ships neutral, unopinionated token values so that pass is a values
change, not a rewrite.