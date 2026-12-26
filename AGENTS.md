# AGENTS.md — Instructions for AI Agents

**This file is the primary entry point for any AI model or agent (Grok, Gemini, ChatGPT, Claude, Perplexity, Cursor, Copilot, etc.) working on this repository.**

Last updated: 2026-12-26

## Project Summary

We Commerce AI is a multivendor dropshipping e-commerce platform.  
Sylhety Bazar (Sylhet, Bangladesh) is the first reseller.

Key capabilities:
- Multivendor marketplace
- Native dropshipping with order routing
- Product import from Alibaba, Amazon, manufacturers, and manual entry
- Free AI tools for sellers (listing generation, pricing, setup wizard, support co-pilot, etc.)

## Current Repository State

- Documentation-first stage
- No application source code yet
- All technical decisions and schemas are defined in `/docs`
- Phase 0 (foundation) is next

Always check `docs/ROADMAP.md` for the latest phase and priorities.

## How AI Agents Should Work Here

1. **Read first**: `AGENTS.md` → `README.md` → relevant file in `/docs`
2. **Never invent architecture** that contradicts the docs. Propose changes via PR description or by updating the docs first.
3. **Prefer small, atomic changes**. One concern per commit/PR.
4. **Update documentation** whenever you change schema, API contracts, agent behavior, or user flows.
5. **Do not commit secrets**. Use `.env.example`. Real keys stay in environment variables / secrets manager.
6. **TypeScript + strict mode** is required for all new code.
7. **Naming**: Use clear English names. Prefer domain language (`Vendor`, `Reseller`, `DropshipOrder`, `ListingEnrichment`).
8. **AI features**: Keep free/open-source model paths as the default. Document any paid model fallback.
9. **Sylhety Bazar**: Treat it as a first-class reseller with custom branding support. Do not hard-code marketplace-only logic that breaks multi-tenant reseller stores.

## Recommended Workflow for Agents

```
1. Understand the task against ROADMAP.md and TECHNICAL_SPECS.md
2. Check DATABASE_SCHEMA.md if data is involved
3. Check AI_AGENTS_AND_PROMPTS.md if building or changing AI behavior
4. Implement in a feature branch
5. Update relevant docs
6. Open a clear PR with:
   - What changed
   - Why
   - How to test
   - Any new env vars or migrations
```

## File Ownership Hints

| Area | Primary Docs |
|------|--------------|
| Overall plan & phases | docs/ROADMAP.md |
| Tech decisions | docs/TECHNICAL_SPECS.md, docs/ARCHITECTURE.md |
| Data model | docs/DATABASE_SCHEMA.md |
| AI prompts & agents | docs/AI_AGENTS_AND_PROMPTS.md |
| UX journeys | docs/USER_FLOWS.md |

## Coding Conventions (Initial)

- Next.js 15 App Router
- TypeScript strict
- Tailwind + shadcn/ui
- Server Components by default; Client Components only when needed
- Zod for validation
- Prefer server actions / route handlers over ad-hoc APIs initially
- All monetary values stored in the smallest currency unit (e.g. paisa for BDT) + currency code

## Safety Rules for Agents

- Do not scrape Alibaba or Amazon in ways that violate their Terms of Service. Prefer official APIs or human-assisted import + AI enrichment.
- Dropshipping reliability is critical. Always surface lead times and supplier confirmation states to buyers.
- Bangladesh market: prioritize bKash / Nagad / local UX patterns.

## When You Are Stuck

1. Re-read the relevant docs
2. Propose a minimal design change in a comment or PR
3. Ask the human maintainer (Sourav) for clarification on product priorities

---

**Maintainer contact**: Sourav Sarker Suvra (@Souravsuvro)
