# Database Schema (PostgreSQL)

**Last updated**: 2026-12-26  
**Target**: PostgreSQL 16+ (Supabase preferred) + pgvector extension

All monetary values are stored as integers in the smallest unit (e.g. BDT paisa) + `currency` code (ISO 4217).

## Core Entities

### users
- id (uuid, pk)
- email (unique)
- phone (nullable, unique where present)
- full_name
- role: enum (`buyer`, `vendor`, `reseller`, `admin`)
- avatar_url
- locale (default `bn`)
- created_at, updated_at

### vendors
- id (uuid, pk)
- user_id (fk → users)
- business_name
- business_type (manufacturer, importer, local_seller, entrepreneur, other)
- verification_status (`pending`, `verified`, `rejected`)
- country (default `BD`)
- alibaba_store_url / amazon_seller_id (nullable)
- payout_details (jsonb, encrypted at rest later)
- created_at, updated_at

### resellers
- id (uuid, pk)
- user_id (fk → users)
- store_name
- slug (unique)
- custom_domain (nullable)
- branding (jsonb: logo, colors, tagline)
- is_active
- priority_support (boolean) — true for Sylhety Bazar
- created_at, updated_at

### categories
- id, name, slug, parent_id, path, is_active

### products
- id (uuid, pk)
- vendor_id (fk)
- title
- slug
- description (markdown / rich text)
- short_description
- status (`draft`, `active`, `archived`)
- product_type (`physical`, `digital`, `service`)
- source_type (`manual`, `alibaba`, `amazon`, `csv`)
- source_url (nullable)
- source_external_id (nullable)
- category_id
- tags (text[])
- images (jsonb array of urls + alt)
- attributes (jsonb)
- seo (jsonb: title, description, keywords)
- lead_time_days_min / lead_time_days_max
- is_dropship_eligible (boolean)
- created_at, updated_at

### product_variants
- id, product_id
- sku
- title (e.g. "Black / 128GB")
- price (integer, minor units)
- compare_at_price
- cost_price (supplier cost)
- currency (default `BDT`)
- inventory_quantity (nullable for on-demand)
- inventory_policy (`deny`, `continue`, `on_demand`, `pre_order`)
- weight, weight_unit
- barcode
- is_active

### product_embeddings (for AI search)
- product_id
- embedding (vector)
- model_version
- updated_at

### orders
- id, order_number (human readable)
- buyer_id (nullable for guest)
- reseller_id (nullable — which storefront)
- status
- currency
- subtotal, shipping_total, tax_total, discount_total, grand_total (all integer minor units)
- shipping_address (jsonb)
- billing_address (jsonb)
- notes
- placed_at, updated_at

### order_items
- id, order_id, product_id, variant_id
- title, sku, quantity
- unit_price, total_price
- cost_price (at time of order)
- vendor_id

### dropship_orders
- id, order_item_id / order_id
- vendor_id
- supplier_order_reference
- status (`pending_confirmation`, `confirmed`, `shipped`, `delivered`, `cancelled`, `failed`)
- tracking_number, tracking_url
- carrier
- estimated_delivery
- raw_supplier_response (jsonb)
- created_at, updated_at

### ai_jobs / ai_generations (optional tracking)
- id, user_id, type (`listing_generate`, `pricing`, `reply`, etc.)
- input (jsonb), output (jsonb)
- model_used, tokens, status, created_at

## Indexes & Notes

- Unique indexes on product.slug, reseller.slug, order.order_number
- GIN indexes on tags, attributes, images where useful
- Soft deletes preferred over hard deletes for products and orders
- Row Level Security (RLS) policies on Supabase for vendor isolation

## Migrations

All schema changes must be versioned migrations. Agents must never apply raw SQL against production without a migration file.

Update this document whenever the schema changes.
