# AVIKRAT

**Inference infrastructure for long-context and long-running AI systems.**

AVIKRAT is exploring a persistent-state approach to inference: process historical context into a compact state, then carry that state forward alongside a recent context window. The website presents the architecture, research direction, evaluation framework, model demonstration, and areas under investigation. Benchmark figures are shown only when measurements have been validated.

## Website

The site is a responsive single-page application built with React, TypeScript, Vite, Tailwind CSS, and React Router.

It includes pages for:

- Technology and architecture
- Models and the Qwen3-1.7B demonstration
- Benchmarks and research
- Solutions and custom deployments
- Company, resources, and contact

The contact form requires a backend endpoint. By default it submits to `POST /api/contact`; configure `VITE_CONTACT_ENDPOINT` at build time to use another endpoint. The endpoint must accept the inquiry JSON and return a 2xx JSON response. The frontend does not simulate successful delivery.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript project checks |

## Deployment

Build with `npm run build` and publish the contents of `dist/` to a static host. Configure the host to serve `index.html` for application routes so direct visits and refreshes on paths such as `/benchmarks` and `/research` load the client-side application.

For Vercel, `vercel.json` selects the **Other** framework preset, runs the Vite build, publishes `dist/`, and rewrites client-side routes to `index.html`. Set the Vercel Root Directory to the repository root (the folder containing `package.json` and `vercel.json`).

Configure the contact API separately; a static host alone does not provide the `/api/contact` endpoint.

## Project layout

```text
src/
  assets/       Logo and self-hosted fonts
  components/   Page sections and shared UI
  data/         Navigation and page content
  hooks/        Shared React hooks
  pages/        Route-level pages
  routes/       React Router route definitions
  services/     Contact API boundary
  styles/       Fonts, design tokens, and global styles
```

## Content and measurement

The site describes work in progress. Conceptual diagrams are not benchmark results, and unvalidated measurements should remain unpublished. Keep claims consistent with the available evidence and project data.

## License

This project is proprietary and all rights are reserved. See [LICENSE](./LICENSE) for the applicable terms. No right to copy, modify, distribute, or otherwise use this work is granted without prior written permission from AVIKRAT.
