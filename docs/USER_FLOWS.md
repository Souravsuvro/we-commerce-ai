# User Flows

**Last updated**: 2026-12-26

## 1. New Vendor Onboarding (with AI)

1. Sign up / login → choose “Sell on We Commerce AI”
2. Complete basic business profile
3. Launch **Store Setup Wizard** (AI)
4. AI suggests categories, policies, and first product ideas
5. Vendor creates first product (manual or import)
6. Optional: Use Listing Generator + Pricing Optimizer
7. Submit for verification (if required) → start selling

## 2. Sylhety Bazar Reseller Experience

1. Admin creates / activates Sylhety Bazar reseller account with branding
2. Reseller can:
   - Sell any active dropship-eligible products from the catalog
   - Add own products
   - Customize storefront (logo, colors, domain)
3. Orders placed on Sylhety Bazar storefront are tagged with `reseller_id`
4. Dropship orders route to the original vendor
5. Reseller sees margin and order status in their dashboard

## 3. Manual Product Creation

1. Vendor opens “Add Product”
2. Fills title, description, images, variants, pricing, inventory policy
3. Optionally runs Listing Quality Scorer
4. Saves as draft or publishes

## 4. Alibaba / External Import Flow

1. Vendor pastes product URL (or uploads CSV)
2. System fetches available metadata (within ToS / official channels)
3. **Listing Generator** enriches content (title, description BN+EN, attributes)
4. Vendor reviews and edits
5. Sets cost price, selling price, lead time, inventory policy
6. Publishes (or saves draft)

## 5. Buyer Purchase (Dropship Product)

1. Buyer browses marketplace or Sylhety Bazar storefront
2. Views product with clear lead time and shipping expectations
3. Adds to cart → checkout (bKash / Nagad / etc.)
4. Order created + DropshipOrder(s) generated
5. Vendor receives notification
6. Vendor confirms → ships → tracking updated
7. Buyer receives status updates

## 6. Customer Support with Co-pilot

1. Buyer asks question (site form or WhatsApp)
2. Vendor opens conversation in dashboard
3. Co-pilot suggests 1–3 replies based on order + product context
4. Vendor edits and sends

## 7. Admin Verification

1. New vendor applies
2. Admin reviews business details
3. Approves / requests more info / rejects
4. Verified vendors gain full listing privileges

Update this document when major flows change.
