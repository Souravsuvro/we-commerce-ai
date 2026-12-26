import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  integer,
  jsonb,
  pgEnum,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Enums
export const userRoleEnum = pgEnum("user_role", [
  "buyer",
  "vendor",
  "reseller",
  "admin",
]);

export const verificationStatusEnum = pgEnum("verification_status", [
  "pending",
  "verified",
  "rejected",
]);

export const productStatusEnum = pgEnum("product_status", [
  "draft",
  "active",
  "archived",
]);

export const productTypeEnum = pgEnum("product_type", [
  "physical",
  "digital",
  "service",
]);

export const sourceTypeEnum = pgEnum("source_type", [
  "manual",
  "alibaba",
  "amazon",
  "csv",
]);

export const inventoryPolicyEnum = pgEnum("inventory_policy", [
  "deny",
  "continue",
  "on_demand",
  "pre_order",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);

export const dropshipStatusEnum = pgEnum("dropship_status", [
  "pending_confirmation",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "failed",
]);

// Tables
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  fullName: text("full_name"),
  role: userRoleEnum("role").default("buyer").notNull(),
  avatarUrl: text("avatar_url"),
  locale: text("locale").default("bn").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const vendors = pgTable("vendors", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  businessName: text("business_name").notNull(),
  businessType: text("business_type"), // manufacturer, importer, local_seller, entrepreneur, other
  verificationStatus: verificationStatusEnum("verification_status")
    .default("pending")
    .notNull(),
  country: text("country").default("BD").notNull(),
  alibabaStoreUrl: text("alibaba_store_url"),
  amazonSellerId: text("amazon_seller_id"),
  payoutDetails: jsonb("payout_details"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const resellers = pgTable(
  "resellers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    storeName: text("store_name").notNull(),
    slug: text("slug").notNull(),
    customDomain: text("custom_domain"),
    branding: jsonb("branding").$type<{
      logo?: string;
      colors?: { primary?: string; secondary?: string; accent?: string };
      tagline?: string;
    }>(),
    isActive: boolean("is_active").default(true).notNull(),
    prioritySupport: boolean("priority_support").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("resellers_slug_idx").on(table.slug)]
);

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  parentId: uuid("parent_id"),
  path: text("path"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const products = pgTable(
  "products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    vendorId: uuid("vendor_id")
      .notNull()
      .references(() => vendors.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    slug: text("slug").notNull(),
    description: text("description"),
    shortDescription: text("short_description"),
    status: productStatusEnum("status").default("draft").notNull(),
    productType: productTypeEnum("product_type").default("physical").notNull(),
    sourceType: sourceTypeEnum("source_type").default("manual").notNull(),
    sourceUrl: text("source_url"),
    sourceExternalId: text("source_external_id"),
    categoryId: uuid("category_id").references(() => categories.id),
    tags: text("tags").array(),
    images: jsonb("images").$type<{ url: string; alt?: string }[]>(),
    attributes: jsonb("attributes"),
    seo: jsonb("seo").$type<{ title?: string; description?: string; keywords?: string[] }>(),
    leadTimeDaysMin: integer("lead_time_days_min"),
    leadTimeDaysMax: integer("lead_time_days_max"),
    isDropshipEligible: boolean("is_dropship_eligible").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("products_slug_idx").on(table.slug),
    index("products_vendor_idx").on(table.vendorId),
    index("products_status_idx").on(table.status),
  ]
);

export const productVariants = pgTable("product_variants", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  sku: text("sku"),
  title: text("title"), // e.g. "Black / 128GB"
  price: integer("price").notNull(), // minor units (paisa)
  compareAtPrice: integer("compare_at_price"),
  costPrice: integer("cost_price"),
  currency: text("currency").default("BDT").notNull(),
  inventoryQuantity: integer("inventory_quantity"),
  inventoryPolicy: inventoryPolicyEnum("inventory_policy")
    .default("on_demand")
    .notNull(),
  weight: integer("weight"),
  weightUnit: text("weight_unit").default("g"),
  barcode: text("barcode"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  buyerId: uuid("buyer_id").references(() => users.id),
  resellerId: uuid("reseller_id").references(() => resellers.id),
  status: orderStatusEnum("status").default("pending").notNull(),
  currency: text("currency").default("BDT").notNull(),
  subtotal: integer("subtotal").notNull(),
  shippingTotal: integer("shipping_total").default(0).notNull(),
  taxTotal: integer("tax_total").default(0).notNull(),
  discountTotal: integer("discount_total").default(0).notNull(),
  grandTotal: integer("grand_total").notNull(),
  shippingAddress: jsonb("shipping_address"),
  billingAddress: jsonb("billing_address"),
  notes: text("notes"),
  placedAt: timestamp("placed_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: uuid("product_id").references(() => products.id),
  variantId: uuid("variant_id").references(() => productVariants.id),
  title: text("title").notNull(),
  sku: text("sku"),
  quantity: integer("quantity").notNull(),
  unitPrice: integer("unit_price").notNull(),
  totalPrice: integer("total_price").notNull(),
  costPrice: integer("cost_price"),
  vendorId: uuid("vendor_id").references(() => vendors.id),
});

export const dropshipOrders = pgTable("dropship_orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  orderItemId: uuid("order_item_id").references(() => orderItems.id),
  vendorId: uuid("vendor_id")
    .notNull()
    .references(() => vendors.id),
  supplierOrderReference: text("supplier_order_reference"),
  status: dropshipStatusEnum("status").default("pending_confirmation").notNull(),
  trackingNumber: text("tracking_number"),
  trackingUrl: text("tracking_url"),
  carrier: text("carrier"),
  estimatedDelivery: timestamp("estimated_delivery", { withTimezone: true }),
  rawSupplierResponse: jsonb("raw_supplier_response"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

// Relations (for query convenience)
export const usersRelations = relations(users, ({ one }) => ({
  vendor: one(vendors, { fields: [users.id], references: [vendors.userId] }),
  reseller: one(resellers, { fields: [users.id], references: [resellers.userId] }),
}));

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  user: one(users, { fields: [vendors.userId], references: [users.id] }),
  products: many(products),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  vendor: one(vendors, { fields: [products.vendorId], references: [vendors.id] }),
  category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
  variants: many(productVariants),
}));

export const productVariantsRelations = relations(productVariants, ({ one }) => ({
  product: one(products, { fields: [productVariants.productId], references: [products.id] }),
}));
