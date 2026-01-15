import { neon, type NeonQueryFunction } from "@neondatabase/serverless"
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http"
import * as schema from "./schema"

// ===========================================
// Environment Variable Validation
// ===========================================

const databaseUrl = process.env.DATABASE_URL

// Database is optional for this demo - features work without persistence
let sql: NeonQueryFunction<false, false> | null = null
let db: NeonHttpDatabase<typeof schema> | null = null

if (databaseUrl) {
  try {
    sql = neon(databaseUrl)
    db = drizzle(sql, { schema })
  } catch (error) {
    console.error(
      "[Database] Failed to initialize connection:",
      error instanceof Error ? error.message : "Unknown error"
    )
  }
} else {
  // Only log in development to avoid noise in production
  if (process.env.NODE_ENV === "development") {
    console.info(
      "[Database] DATABASE_URL not configured - database features disabled"
    )
  }
}

// ===========================================
// Exports
// ===========================================

/**
 * Database instance - may be null if DATABASE_URL is not configured.
 * Always check for null before using:
 * 
 * @example
 * ```ts
 * import { db } from "@/lib/db"
 * 
 * if (db) {
 *   const results = await db.select().from(notes)
 * } else {
 *   // Handle missing database gracefully
 * }
 * ```
 */
export { db }

/**
 * Check if the database is available
 */
export const isDatabaseAvailable = (): boolean => db !== null

// Re-export schema for convenience
export * from "./schema"
