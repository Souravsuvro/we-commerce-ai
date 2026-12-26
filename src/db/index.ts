import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * Database client.
 * Set DATABASE_URL in your environment (Supabase connection string recommended).
 */
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn(
    "[db] DATABASE_URL is not set. Database operations will fail until configured."
  );
}

const client = postgres(connectionString || "postgres://placeholder", {
  prepare: false, // required for Supabase transaction pooler
});

export const db = drizzle(client, { schema });

export type Database = typeof db;
