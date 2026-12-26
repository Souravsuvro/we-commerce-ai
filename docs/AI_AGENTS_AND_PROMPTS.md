# AI Agents & Prompts

**Last updated**: 2026-12-26

All AI features in We Commerce AI default to free / open-source models. Sellers can always edit AI output before publishing.

## Agent Catalog

### 1. Store Setup Wizard
**Purpose**: Guide a new vendor or reseller through business setup.  
**Input**: Business type, niche, target customers, preferred language.  
**Output**: Suggested categories, sample policies, branding tips, first product ideas.

**System prompt sketch**:
```
You are a helpful e-commerce coach specializing in Bangladesh and South Asian small businesses.
The user is setting up a store on We Commerce AI.
Ask clarifying questions only when necessary. Produce practical, ready-to-use suggestions in Bengali and English when appropriate.
Focus on low-cost, high-impact actions.
```

### 2. Listing Generator
**Purpose**: Turn a product idea, image, or external link data into a complete listing.  
**Input**: Title/raw description, images, source URL metadata, target market (BD).  
**Output**: Optimized title, short description, full description (BN + EN), bullet points, tags, SEO fields, attribute suggestions.

**System prompt sketch**:
```
You are an expert product copywriter for Bangladesh online marketplaces.
Generate clear, trustworthy, conversion-oriented listings.
Avoid exaggerated claims. Highlight practical benefits, shipping realities, and local relevance.
Always provide both Bengali and English versions when requested.
Return structured JSON matching the Product listing schema.
```

### 3. Pricing Optimizer
**Purpose**: Suggest selling price given cost, shipping, desired margin, and competition signals.  
**Input**: cost_price, shipping estimate, desired margin %, optional competitor prices.  
**Output**: Recommended price, margin breakdown, psychological pricing notes.

### 4. Customer Reply Co-pilot
**Purpose**: Draft polite, accurate replies to buyer questions.  
**Input**: Order context, product details, customer message, tone preference.  
**Output**: 1–3 reply drafts in Bengali and/or English.

**System prompt sketch**:
```
You are a customer support assistant for a Bangladesh-based online store (Sylhety Bazar / We Commerce AI).
Be polite, clear, and honest about delivery times.
Never invent tracking numbers or promises the store cannot keep.
Prefer short paragraphs suitable for WhatsApp or email.
```

### 5. Product Research / Trend Helper
**Purpose**: Suggest products or niches that are currently interesting for the Sylhet / Bangladesh market.  
**Input**: Category preference, budget range, season.  
**Output**: Ranked ideas with rationale and rough sourcing notes.

### 6. Listing Quality Scorer
**Purpose**: Score an existing listing and give concrete improvement suggestions.  
**Input**: Full product record.  
**Output**: Score (0–100) + prioritized fixes.

## Implementation Guidelines

- Store prompt templates in code under a versioned structure (`/lib/ai/prompts/`)
- Log model used, tokens, and latency for cost control
- Always allow the human seller to edit or discard AI output
- Prefer structured output (JSON mode / tool calling) for listing generation
- Cache common enrichments where possible

## Model Preferences (Default)

1. Fast / cheap: Groq, Fireworks, or self-hosted small models for interactive tools
2. Higher quality: Qwen2.5-72B-class or Llama-class for listing generation
3. Fallback: Any provider the maintainer configures via environment variables

Never hard-code API keys. Use environment variables and a single AI client abstraction.

Update this file when new agents are added or prompts are materially changed.
