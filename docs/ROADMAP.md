# Roadmap & Step-by-Step Build Plan

**Last updated**: 2026-12-26

This is the single source of truth for development sequencing.

## Phase Overview

| Phase | Focus | Target Duration | Status |
|-------|-------|-----------------|--------|
| 0 | Foundation | 4–6 weeks | Not started |
| 1 | Dropshipping Engine | 4–5 weeks | Pending |
| 2 | AI Layer | 5–7 weeks | Pending |
| 3 | External Integrations | 4–6 weeks | Pending |
| 4 | Scale & Polish | Ongoing | Pending |

---

## Phase 0 — Foundation (Next)

**Goal**: Working multivendor marketplace skeleton with Sylhety Bazar as first reseller storefront.

### Tasks
1. Initialize Next.js 15 + TypeScript + Tailwind + shadcn/ui monorepo (or single app)
2. Set up Supabase project (or equivalent PostgreSQL) + Auth with roles: `buyer`, `vendor`, `reseller`, `admin`
3. Core data models (see DATABASE_SCHEMA.md): User, Vendor, Reseller, Product, ProductVariant, Category
4. Manual product CRUD (vendor dashboard)
5. Public marketplace product listing + product detail pages
6. Basic cart + checkout skeleton (payment providers later)
7. Sylhety Bazar branded storefront route (custom domain ready / subdomain)
8. Basic admin panel
9. `.env.example`, CI skeleton, linting, formatting

**Exit criteria**: A visitor can browse products, a vendor can add a product manually, Sylhety Bazar has its own branded view.

---

## Phase 1 — Dropshipping Engine

**Goal**: Orders can be routed to suppliers; basic profit calculation and status tracking exist.

### Tasks
1. Order + OrderItem + DropshipOrder models
2. Order state machine (pending → confirmed → processing → shipped → delivered / cancelled)
3. Supplier notification (email + WhatsApp placeholder)
4. Inventory / availability status (`in_stock`, `on_demand`, `out_of_stock`, `pre_order`)
5. Margin & profit calculator (supplier cost + shipping + platform fee)
6. Basic payout tracking for vendors
7. Lead-time display on product pages

**Exit criteria**: An order placed on Sylhety Bazar can be marked as dropship and assigned to a supplier with status updates.

---

## Phase 2 — AI Layer (Free Tools)

**Goal**: Sellers get powerful free AI assistance for setup and daily operations.

### Tasks
1. AI service layer (open-source model routing)
2. Product Listing Generator agent
3. Store Setup Wizard agent
4. Pricing Optimizer
5. Customer Reply Co-pilot
6. Product Research / Trend helper (initial version)
7. Listing quality scorer
8. Vector embeddings for product search & recommendations (pgvector)

**Exit criteria**: A new vendor can use AI tools to generate a complete listing and get pricing suggestions without leaving the dashboard.

---

## Phase 3 — External Product Ingestion

**Goal**: Products can be imported from Alibaba, Amazon, and bulk sources with AI enrichment.

### Tasks
1. Alibaba import flow (link → fetch metadata → AI enrich → review → publish) — respect ToS, prefer official APIs
2. Amazon product data import / affiliate-friendly path
3. Bulk CSV/Excel upload with mapping UI
4. Manufacturer / local seller accelerated onboarding
5. Image processing & optimization pipeline
6. Attribute mapping & category suggestion

**Exit criteria**: A vendor can paste an Alibaba product link, review AI-generated content, and publish a listing in under 5 minutes.

---

## Phase 4 — Scale, Reliability & Polish

- Advanced analytics for vendors & resellers
- Full payment integration (bKash, Nagad, SSLCommerz, Stripe)
- WhatsApp Business Catalog sync for Sylhety Bazar
- Multi-language (Bengali primary + English)
- Mobile-optimized PWA or native apps
- Fraud signals, rate limiting, audit logs
- Performance, monitoring, observability
- White-label options for additional resellers

---

## Immediate Next Actions (for any agent starting work)

1. Confirm Phase 0 task list with maintainer if needed
2. Scaffold the Next.js application
3. Create initial database migrations matching DATABASE_SCHEMA.md
4. Implement auth + role-based access
5. Build the minimal product CRUD for vendors

Update this file whenever a phase is completed or priorities change.
