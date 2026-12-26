# We Commerce AI

**AI-powered multivendor dropshipping e-commerce platform**

Sylhety Bazar is the first official reseller on the platform.

We Commerce AI enables manufacturers, Alibaba/Amazon suppliers, local sellers, entrepreneurs, and businesses to list products (manually or via import). Resellers can run branded storefronts with native dropshipping, automated order routing, and powerful **free-to-use AI tools** for business setup, listing generation, pricing, marketing, and support.

Built from day one for collaboration between human developers and multiple AI models/agents (Grok, Gemini, ChatGPT, Claude, Perplexity, Cursor, etc.).

**Repository**: https://github.com/Souravsuvro/we-commerce-ai  
**Owner**: Sourav Sarker Suvra (@Souravsuvro)

---

## Quick Links for Humans & AI Agents

| Document | Purpose |
|----------|---------|
| [AGENTS.md](./AGENTS.md) | **Start here if you are an AI agent**. Conventions, current status, how to work safely on this repo |
| [docs/TECHNICAL_SPECS.md](./docs/TECHNICAL_SPECS.md) | Full technical specifications |
| [docs/DATABASE_SCHEMA.md](./docs/DATABASE_SCHEMA.md) | Database schema (PostgreSQL) |
| [docs/AI_AGENTS_AND_PROMPTS.md](./docs/AI_AGENTS_AND_PROMPTS.md) | AI features + reusable agent prompts |
| [docs/USER_FLOWS.md](./docs/USER_FLOWS.md) | Key user journeys |
| [docs/ROADMAP.md](./docs/ROADMAP.md) | Phased development plan |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | System architecture |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contribution guidelines |

---

## Core Goals

1. Multivendor marketplace + native dropshipping
2. Easy product ingestion from Alibaba.com, Amazon.com, manufacturers, and local sellers (manual + assisted)
3. Powerful free AI tools so any seller can set up and run a professional store
4. Sylhety Bazar as the first production reseller (branded storefront, priority support)
5. Clean, well-documented codebase optimized for AI-assisted development

---

## Tech Stack (Target)

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Next.js Route Handlers + optional NestJS/FastAPI workers
- **Database**: PostgreSQL (Supabase preferred) + Redis
- **Auth**: Supabase Auth or Clerk (multi-role)
- **Storage**: Cloudflare R2 / Supabase Storage
- **Search**: Meilisearch or Typesense
- **AI**: Open-source models (Qwen, Llama, DeepSeek, Gemma) via vLLM / Groq / Fireworks + LangGraph-style agents
- **Jobs**: BullMQ / Inngest / Trigger.dev
- **Payments**: bKash, Nagad, SSLCommerz, Stripe
- **Hosting**: Vercel (frontend) + Railway/Render for workers

---

## Current Status (as of Dec 2026)

- Repository initialized
- Documentation and AI agent guidelines in place
- No application code yet (Phase 0 pending)
- Sylhety Bazar integration planned as first reseller

See [docs/ROADMAP.md](./docs/ROADMAP.md) for the full step-by-step plan.

---

## Working with AI Agents

This repository is intentionally structured so that **Grok, Gemini, ChatGPT, Claude, Perplexity, Cursor, and other agents** can pick up work productively.

1. Always read `AGENTS.md` first.
2. Check `docs/ROADMAP.md` and the relevant technical docs before making changes.
3. Prefer small, focused PRs with clear commit messages.
4. Update documentation when you change architecture, schema, or agent behavior.
5. Never commit secrets. Use `.env.example`.

---

## License

MIT (see LICENSE)

---

**Maintainer**: Sourav Sarker Suvra  
**Related project**: Sylhety Bazar (Sylhet, Bangladesh marketplace)
