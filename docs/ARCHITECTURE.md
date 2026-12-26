# Architecture Overview

**Last updated**: 2026-12-26

## High-Level Diagram (Text)

```
[Buyers / Resellers / Vendors]
          |
          v
   Next.js 15 (Vercel)
   - App Router
   - Server Components + Route Handlers
   - Auth (Supabase / Clerk)
          |
          +-----> PostgreSQL (Supabase) + pgvector
          |
          +-----> Redis (cache, queues)
          |
          +-----> AI Workers (LangGraph-style agents)
          |         - Open-source model providers
          |
          +-----> Background Jobs (Inngest / BullMQ)
          |
          +-----> Storage (R2 / Supabase Storage)
          |
          +-----> Search (Meilisearch / Typesense)
          |
          +-----> Payment Providers (bKash, Nagad, SSLCommerz, Stripe)
```

## Multi-Tenancy Model

- Marketplace is the default catalog
- Resellers (Sylhety Bazar first) have their own storefronts that can sell marketplace dropship products + their own catalog
- Vendors own products; orders are attributed correctly for payouts

## Key Design Decisions

1. **Documentation-first**: Schema, prompts, and flows live in `/docs` so any AI agent can orient quickly.
2. **AI is assistive, not autonomous**: Sellers always review AI-generated content.
3. **Honest dropshipping**: Lead times and confirmation states are first-class.
4. **Bangladesh-first UX**: Payments, language, and communication channels optimized for local users.
5. **Open-source AI default**: Keeps the free tier sustainable.

## Future Extensions

- Dedicated worker services if AI or import volume grows
- Event bus for order status changes
- Multi-region if expanding beyond South Asia

Update this document when major architectural changes occur.
