# Technical Specifications

**Last updated**: 2026-12-26

## Platform Goals

- Multivendor marketplace with native dropshipping
- First-class support for reseller storefronts (Sylhety Bazar as #1)
- Product sources: manual, Alibaba, Amazon, manufacturers, local sellers, bulk CSV
- Free AI assistance for every seller (setup, listings, pricing, support, marketing)
- Bangladesh-first (BDT, bKash/Nagad, Bengali UX) with global expansion path

## Non-Functional Requirements

- **Performance**: Product listing pages < 1.5s TTFB on Vercel edge where possible
- **Reliability**: Dropshipping status must be visible and honest (lead times, confirmation states)
- **Security**: RLS / proper authorization, no secrets in repo, rate limiting on AI endpoints
- **Observability**: Structured logging, Sentry, basic product analytics
- **Cost control**: Prefer open-source / free-tier AI inference; cache aggressively

## Roles & Permissions

| Role | Capabilities |
|------|--------------|
| buyer | Browse, cart, checkout, order history |
| vendor | Manage own products, view own orders, AI tools, payouts |
| reseller | Branded storefront, can sell any active dropship-eligible products + own products, analytics |
| admin | Full access, verification, platform settings |

## Product Ingestion Rules

1. Manual creation always available
2. External import (Alibaba/Amazon) must go through a review step before publish
3. AI enrichment is optional but strongly recommended
4. Source attribution retained for compliance and debugging
5. Never auto-publish scraped content without human or strong AI + rule checks

## Dropshipping Rules

- Product must be marked `is_dropship_eligible`
- Variant must have a valid `cost_price` and inventory policy
- Orders create corresponding `dropship_orders` records
- Lead time is shown to the buyer before purchase
- Supplier confirmation is a first-class status

## AI Requirements

- Default path uses open-source models (Qwen2.5 / Llama / DeepSeek class)
- All AI outputs are editable by the seller before use
- Free tier must remain usable for new sellers
- Prompts and agent definitions live in `docs/AI_AGENTS_AND_PROMPTS.md` and code under a clear `/lib/ai` or `/agents` structure

## Payments (Target)

- Primary: bKash, Nagad, SSLCommerz
- Secondary: Stripe for international
- COD carefully controlled (high-risk)

## Internationalization

- Primary UI language: Bengali + English toggle
- Product content can be bilingual
- Currency: BDT primary, multi-currency later

## Repository Conventions

- TypeScript strict
- Feature folders preferred over deep nesting where practical
- All public APIs documented
- Migrations for every schema change
- Update docs in the same PR when behavior changes

See also: ARCHITECTURE.md, DATABASE_SCHEMA.md, ROADMAP.md
