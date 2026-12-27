# Requirements completion register — we-commerce-ai

| Field | Value |
|---|---|
| Repository | [Souravsuvro/we-commerce-ai](https://github.com/Souravsuvro/we-commerce-ai) |
| Default branch | `main` |
| Visibility | public |
| Primary language | TypeScript |
| Last push seen | 2026-12-26 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

AI-powered multivendor dropshipping marketplace. Sylhety Bazar (Sylhet, Bangladesh) is the first reseller. Documentation and schema lead the build.

- **Live:** No production URL in the repo metadata.
- **Host:** Not deployed as a store yet. Do not attach a payment provider.
- **Stack evidence:** Docs under `/docs`, plus a Next.js/Drizzle scaffold (`src`, `drizzle.config.ts`) that must follow the docs.
- **GitHub description:** We Commerce AI – AI-powered multivendor dropshipping e-commerce platform. Sylhety Bazar as first reseller. Built for AI agent collaboration 

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `main` **(default)**

Bot or publish branches (left untouched on purpose):

- None.

## Register

### REQ-WC-001 — Docs win over code

- **Status:** `OPEN`
- **Priority:** P0
- **Statement:** Agents shall read `AGENTS.md`, `README.md`, `docs/ROADMAP.md`, `docs/TECHNICAL_SPECS.md`, `docs/DATABASE_SCHEMA.md`, `docs/ARCHITECTURE.md`, and `docs/USER_FLOWS.md` before editing `src`. Architecture that contradicts those files shall not be invented.
- **Rationale:** AGENTS.md (2026-12-26) says documentation-first. The tree now also contains `src` and Drizzle. That contradiction is unresolved.
- **Acceptance:**
  - [x] Those doc files are linked from README
  - [x] `src/` and `drizzle.config.ts` exist
  - [ ] ROADMAP phase reconciled with whatever is in `src`
- **Evidence:** README Quick Links; root tree; existing AGENTS.md.
- **Stop rule:** Do not delete `src` and do not declare Phase 0 finished. Do not replace the docs with a new stack.

### REQ-WC-002 — Product definition

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** The system shall be a multivendor marketplace with native dropshipping and order routing. Product intake shall support manual entry plus assisted import from Alibaba, Amazon, and manufacturers. Sylhety Bazar is the first reseller, not a hard-coded single store.
- **Rationale:** README core goals.
- **Acceptance:**
  - [x] Goals written in README and AGENTS.md
  - [ ] No live checkout verified
- **Evidence:** README.md Core Goals.
- **Stop rule:** Do not collapse this into a single Shopify theme or a Wix store.

### REQ-WC-003 — Free seller AI tools

- **Status:** `NOT_STARTED`
- **Priority:** P1
- **Statement:** Seller AI (listing, pricing, setup wizard, support co-pilot) shall follow `docs/AI_AGENTS_AND_PROMPTS.md`. Tools are not wired until that doc and the roadmap say the phase has started.
- **Rationale:** Prompts exist so agents do not freelance a different assistant.
- **Acceptance:**
  - [x] Doc path is published in README
  - [ ] Feature flags / routes not audited
- **Evidence:** README link to docs/AI_AGENTS_AND_PROMPTS.md.
- **Stop rule:** Do not call a model from a new route without the phase doc.

### REQ-WC-004 — Engineering bar

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** New application code shall be TypeScript strict. One concern per PR. Secrets only in `.env.example` form. Docs update in the same PR as schema, API, or flow changes.
- **Rationale:** Existing AGENTS.md already states this. This register repeats it so it is not 'cleaned up'.
- **Acceptance:**
  - [x] AGENTS.md contains these rules
  - [x] `.env.example` exists
- **Evidence:** AGENTS.md; `.env.example`.
- **Stop rule:** Do not rewrite AGENTS.md. It is authoritative for how to edit. This register is authoritative for scope.

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | Not evidenced at the repo root. Do not add Vercel as a drive-by. |
| Netlify | Not evidenced. Do not add Netlify beside an existing host. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
