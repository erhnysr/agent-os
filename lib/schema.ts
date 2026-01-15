import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  integer,
  boolean,
} from "drizzle-orm/pg-core"

// Agent Memory: Stores learned patterns and context
export const agentMemory = pgTable("agent_memory", {
  id: uuid("id").primaryKey().defaultRandom(),
  appId: text("app_id").notNull(),
  memoryType: text("memory_type").notNull(), // 'pattern', 'preference', 'context'
  key: text("key").notNull(),
  value: jsonb("value").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
})

// Agent Actions Log: Audit trail of all agent decisions
export const agentActionsLog = pgTable("agent_actions_log", {
  id: uuid("id").primaryKey().defaultRandom(),
  appId: text("app_id").notNull(),
  actionType: text("action_type").notNull(),
  actionDescription: text("action_description").notNull(),
  autonomyLevel: integer("autonomy_level").notNull().default(50),
  requiredApproval: boolean("required_approval").notNull().default(false),
  approved: boolean("approved"),
  inputData: jsonb("input_data"),
  outputData: jsonb("output_data"),
  reasoning: text("reasoning"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
})

// User Preferences: Per-app settings including trust levels
export const userPreferences = pgTable("user_preferences", {
  id: uuid("id").primaryKey().defaultRandom(),
  appId: text("app_id").notNull().unique(),
  autonomyLevel: integer("autonomy_level").notNull().default(50),
  settings: jsonb("settings").default({}),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
})

// Calendar Events: For the Calendar app's Four Pillars demo
export const calendarEvents = pgTable("calendar_events", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  description: text("description"),
  startTime: timestamp("start_time", { withTimezone: true }).notNull(),
  endTime: timestamp("end_time", { withTimezone: true }).notNull(),
  color: text("color").default("bg-blue-500"),
  createdByAgent: boolean("created_by_agent").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
})

// Notes: For the Notes app's AI categorization demo
export const notes = pgTable("notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  content: text("content"),
  folder: text("folder").default("Notes"),
  tags: text("tags").array().default([]),
  aiSummary: text("ai_summary"),
  aiCategory: text("ai_category"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
})

// Type exports for use in application
export type AgentMemory = typeof agentMemory.$inferSelect
export type NewAgentMemory = typeof agentMemory.$inferInsert

export type AgentActionsLog = typeof agentActionsLog.$inferSelect
export type NewAgentActionsLog = typeof agentActionsLog.$inferInsert

export type UserPreferences = typeof userPreferences.$inferSelect
export type NewUserPreferences = typeof userPreferences.$inferInsert

export type CalendarEvent = typeof calendarEvents.$inferSelect
export type NewCalendarEvent = typeof calendarEvents.$inferInsert

export type Note = typeof notes.$inferSelect
export type NewNote = typeof notes.$inferInsert
