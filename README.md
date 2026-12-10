# MIT Manipal — Student Life Cycle Management (SLCM) Portal

Student Life Cycle Management (SLCM) web frontend for **Manipal Institute of Technology (MIT Manipal)**.

This repository contains the standalone React + TypeScript frontend (`slcm_frontend`), covering student authentication, the academic dashboard, an evidence-grounded AI policy chatbot interface, and an administrative policy document management workspace.

> **Current Integration Status:** The frontend currently runs in **standalone mock mode** when `VITE_API_BASE_URL` is unset. Sample student profiles, policy excerpts, and job telemetry are local illustrative fixtures and do **not** represent verified live MIT Manipal records or official institute policies.

---

## Problem Statement & Purpose

University students and academic administrators routinely navigate fragmented ordinances, circulars, examination addenda, and scholarship rules. Searching static PDFs manually introduces ambiguity when circulars overlap or conflict.

The MIT Manipal SLCM Portal provides:
- A single student workspace surfacing semester context alongside policy inquiry history.
- An AI policy assistant UI built to present **source-cited answers** and explicitly distinguish `answered`, `conflicting_evidence`, and `insufficient_evidence` outcomes rather than fabricating guidance.
- An administrator document-governance portal to upload, validate, monitor ingestion jobs, retry failures, and retire superseded policy documents.

---

## Key Features

### Student Experience
- **Authentication (`/login`):** Institutional email/password validation, show/hide password toggle, loading/error states, and HttpOnly cookie + CSRF-compatible session requests.
- **Academic Dashboard (`/dashboard`):** Editorial overview with student profile dossier (name, email, department, semester, academic progress), policy inquiry ledger, quick-launch prompts, and academic notices.
- **Policy Assistant (`/chat`, `/chat/:id`):**
  - New conversations, cursor-paginated history rail, Enter-to-send composer, thinking state, auto-scroll, and client-generated UUID (`clientMessageId`) deduplication on retry.
  - Sanitized Markdown rendering (`stripUnsafeHtml` + protocol validation) with zero `dangerouslySetInnerHTML`.
  - Numbered source citation cards with page/section locators, excerpts, version-aware downloads, and an interactive **Book Flip Folio** reader (`PolicyBookViewer`).
  - Explicit visual distinction for `answered`, `conflicting_evidence`, and `insufficient_evidence` responses.

### Administrator Experience
- **Role-Gated Document Governance (`/admin/documents`):**
  - Admin-only sidebar navigation and frontend route guard (`AdminRouteGuard`) returning a `403` view for non-admin sessions (backend authorization remains authoritative).
  - Corpus statistics (`Total Documents`, `Ready`, `Processing`, `Failed`), search, category/status filters, and cursor pagination.
  - Slide-over multipart upload drawer supporting drag-and-drop `PDF`, `DOCX`, and `TXT` files with client-side validation (`10 MB` size limit, `100`-page / `1,000,000`-character limits) and full metadata capture.
  - 2-second job status polling while the page is visible (`queued` → `processing` → `ready` / `failed`), stopping automatically when jobs finish, fail, or the user leaves/hides the tab.
  - Document detail viewer, failed-job retry, and retirement confirmation modal distinguishing retired records from active ones.

---

## Architecture & Tech Stack

- **Framework:** React `^19.3.1`, TypeScript `~7.0.2`, Vite `^8.4.0`
- **Routing:** React Router (`react-router-dom` `^7.18.7`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom semantic CSS tokens (`Newsreader`, `IBM Plex Sans`, `JetBrains Mono`)
- **Networking:** Native `fetch` wrapper (`src/services/apiClient.ts`)
- **Testing & Quality:** Vitest `^5.1.2`, React Testing Library, Playwright `^1.65.2`, `oxlint`

```mermaid
flowchart LR
  User["Student / Admin Browser"] --> UI["React SPA (slcm_frontend)"]
  UI --> Services["Typed Service Layer (src/services/*)"]
  Services -->|"VITE_API_BASE_URL unset (Default)"| Mock["In-Memory Mock Fixtures (src/mock/*)"]
  Services -->|"VITE_API_BASE_URL set (HTTP JSON + Multipart)"| Backend["FastAPI Backend (slcm_backend)"]
  Backend --> RAG["RAG Engine (slcm_rag)"]
  Backend --> Data["Document & Data Pipeline (slcm_data)"]
```

*(Note: `slcm_frontend` communicates exclusively over HTTP JSON / `multipart/form-data` and never imports Python packages, calls LLM APIs directly, or accesses databases from the browser.)*

---

## Screenshots

| View | Status |
| --- | --- |
| Login (`/login`) | *Placeholder — capture locally via `npm run dev` or Playwright (`e2e/portal.spec.ts`)* |
| Student Dashboard (`/dashboard`) | *Placeholder — capture locally after running `npm run dev`* |
| Policy Assistant & Book Flip (`/chat/:id`) | *Placeholder — capture locally after running `npm run dev`* |
| Admin Document Registry (`/admin/documents`) | *Placeholder — switch to Admin role in the top bar* |

---

## Project Structure

```text
.
├── e2e/                     # Playwright browser verification tests
├── public/
│   ├── favicon.svg          # App icon
│   └── policies/            # Sample HTML policy excerpts for local preview
├── src/
│   ├── components/
│   │   ├── admin/           # Upload drawer, detail modal, retire confirmation, status badges
│   │   ├── chat/            # Composer, message bubbles, citation cards, sanitized Markdown
│   │   ├── effects/         # Liquid Glass SVG defs, Glass Shatter, Silk Canvas, Pond Ripple, Follow Text, Book Flip
│   │   ├── layout/          # AppShell, AuthLayout, Sidebar, TopBar, MobileNavDrawer, BrandMark
│   │   └── ui/              # Reusable primitives (Button, Badge, Card, Dialog, Input, Select, Table)
│   ├── context/             # SessionContext & useSession (in-memory session state, 401 expiry handling)
│   ├── mock/                # Standalone synthetic fixtures (users, conversations, documents, folios)
│   ├── pages/               # Route views: Login, Dashboard, Chat, AdminDocuments, NotFound
│   ├── routes/              # AppRouter & AdminRouteGuard
│   ├── services/            # apiClient, authService, studentService, chatService, documentService
│   ├── styles/              # tokens.css, base.css, index.css
│   ├── test/                # Vitest + React Testing Library unit/integration suites
│   ├── types/               # TypeScript domain & API contract interfaces
│   └── utils/               # Sanitized Markdown parser & URL validator
├── .env.example
├── CONTRIBUTIONS.md
├── INTEGRATION_READINESS.md
└── package.json
```

---

## Prerequisites & Setup

- **Node.js:** `24 LTS` recommended (verified in this workspace on `v26.0.0`)
- **npm:** `11.x` (verified with `11.12.1`)

```bash
# 1. Install dependencies
npm ci

# 2. Configure optional environment variables (leave blank for mock mode)
cp .env.example .env

# 3. Start the local Vite development server
npm run dev
```

---

## Environment Variables

See [`.env.example`](./.env.example):

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `""` (empty) | Backend API origin (e.g., `http://localhost:8000`). When empty, services run against in-memory mock fixtures. |
| `VITE_CSRF_COOKIE_NAME` | `slcm_csrf` | Cookie name read by `apiClient` for CSRF double-submit protection. |
| `VITE_CSRF_HEADER_NAME` | `X-CSRF-Token` | Header sent on state-changing requests (`POST`, `PUT`, `PATCH`, `DELETE`). |

---

## Available Scripts

All commands below match `package.json` directly:

| Command | Action |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Run `tsc -b` and emit production bundle to `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run typecheck` | Run TypeScript compiler checks (`tsc -b`) |
| `npm run lint` | Run `oxlint` static analysis across source and test files |
| `npm test` | Run Vitest unit & component tests once (`vitest run`) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright E2E suite against `vite preview` (uses local Google Chrome channel) |

---

## API Architecture & Mock vs. Backend Integration

`src/services/apiClient.ts` wraps native `fetch` with `credentials: 'include'`, CSRF header injection on write methods, offline/network error detection, `401` session-expiry signaling (`slcm:unauthorized`), and normalized `ApiError` parsing (`{ detail }`, `{ message }`, `{ error: { code, message } }`).

Prepared endpoint contracts:
- Auth & Profile: `GET /api/v1/auth/me`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/students/me`
- Chat & Citations: `GET /api/v1/conversations`, `POST /api/v1/conversations`, `GET /api/v1/conversations/{id}/messages`, `POST /api/v1/conversations/{id}/messages`
- Admin Documents: `GET /api/v1/documents`, `POST /api/v1/documents` (`multipart/form-data`), `GET /api/v1/jobs/{id}`, `POST /api/v1/documents/{id}/retry`, `DELETE /api/v1/documents/{id}`, `GET /api/v1/documents/{id}/download`

See [`INTEGRATION_READINESS.md`](./INTEGRATION_READINESS.md) for payload contracts, mock behaviors, and pending backend integration items.

---

## Authentication, Session & Security

- **HttpOnly Cookies Only:** Session tokens are never written to `localStorage` or `sessionStorage`.
- **CSRF Protection:** Write requests read the CSRF token from configured cookies (or auth response metadata) and send `X-CSRF-Token`.
- **Markdown & HTML Sanitization:** Assistant responses are parsed into React elements via `src/utils/sanitizeMarkdown.ts` after stripping `<script>`, `<iframe>`, `<svg>`, inline HTML tags, and non-`http(s)`/`mailto:`/`/` URLs.
- **Role Guards:** Admin navigation and `/admin/documents` are gated by `AdminRouteGuard` in the UI; backend authorization enforces permissions authoritatively.

---

## Testing Strategy

- **Unit & Integration (`npm test`):** Vitest + React Testing Library (`jsdom`) testing sanitization/XSS stripping, login validation & error flows, dashboard/chat interactions, Book Flip folio pagination, role guards, upload limits, 2-second job polling, and API compliance contracts.
- **End-to-End (`npm run test:e2e`):** Playwright tests against `vite preview` in Chrome verifying `/login`, `/dashboard`, `/chat/:id` (citations, Book Flip, error retry), `/admin/documents` (role guard, upload, live polling, retry, retire), and mobile viewport (`390x844`) overflow checks.

---

## Team & Module Ownership

| Member | Module | Responsibility |
| --- | --- | --- |
| **Kavana** | `slcm_data` | Document ingestion, parsing, chunking, and corpus storage pipeline |
| **Yashasvi** | `slcm_rag` | Retrieval-augmented generation, citation extraction, and evidence classification |
| **Subhangi** | `slcm_frontend` | React + TypeScript SPA, design system, student/admin UX, and API integration layer |
| **Peeyush** | `slcm_backend` | FastAPI backend services, auth/CSRF/session endpoints, job orchestration, and final integration |

See [`CONTRIBUTIONS.md`](./CONTRIBUTIONS.md) for detailed module boundaries and current status.
