import { sql } from "drizzle-orm";
import { index, integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const cities = sqliteTable("cities", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  region: text("region").notNull(),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
}, (table) => [uniqueIndex("idx_cities_slug").on(table.slug)]);

export const museums = sqliteTable("museums", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  cityId: integer("city_id").notNull().references(() => cities.id),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  area: text("area").notNull(),
  category: text("category").notNull(),
  summary: text("summary").notNull(),
  editorVerdict: text("editor_verdict").notNull(),
  score: real("score").notNull(),
  collectionScore: real("collection_score").notNull(),
  exhibitionScore: real("exhibition_score").notNull(),
  experienceScore: real("experience_score").notNull(),
  familyScore: real("family_score").notNull(),
  destinationScore: real("destination_score").notNull(),
  visitMinutesMin: integer("visit_minutes_min").notNull(),
  visitMinutesMax: integer("visit_minutes_max").notNull(),
  address: text("address"),
  openingHours: text("opening_hours"),
  ticketPrice: text("ticket_price"),
  reservationUrl: text("reservation_url"),
  officialUrl: text("official_url"),
  sourceUrl: text("source_url"),
  verifiedAt: text("verified_at"),
  visualTheme: text("visual_theme").notNull().default("bronze"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
  uniqueIndex("idx_museums_slug").on(table.slug),
  index("idx_museums_city_published").on(table.cityId, table.isPublished),
  index("idx_museums_category").on(table.category),
]);

export const museumTags = sqliteTable("museum_tags", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  museumId: integer("museum_id").notNull().references(() => museums.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  kind: text("kind").notNull().default("feature"),
}, (table) => [index("idx_museum_tags_museum").on(table.museumId)]);

export const exhibitions = sqliteTable("exhibitions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  museumId: integer("museum_id").notNull().references(() => museums.id),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  type: text("type", { enum: ["permanent", "special"] }).notNull(),
  summary: text("summary").notNull(),
  editorReason: text("editor_reason"),
  startsAt: text("starts_at"),
  endsAt: text("ends_at"),
  ticketPrice: text("ticket_price"),
  reservationNote: text("reservation_note"),
  sourceUrl: text("source_url"),
  verifiedAt: text("verified_at"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
  uniqueIndex("idx_exhibitions_slug").on(table.slug),
  index("idx_exhibitions_museum_published").on(table.museumId, table.isPublished),
  index("idx_exhibitions_end_date").on(table.endsAt),
]);

export const highlights = sqliteTable("highlights", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  museumId: integer("museum_id").notNull().references(() => museums.id),
  slug: text("slug").notNull(),
  name: text("name").notNull(),
  period: text("period"),
  category: text("category"),
  shortIntro: text("short_intro").notNull(),
  story: text("story"),
  galleryLocation: text("gallery_location"),
  isOnDisplay: integer("is_on_display", { mode: "boolean" }).notNull().default(true),
  sourceUrl: text("source_url"),
  verifiedAt: text("verified_at"),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
}, (table) => [
  uniqueIndex("idx_highlights_slug").on(table.slug),
  index("idx_highlights_museum_published").on(table.museumId, table.isPublished),
]);

export const routes = sqliteTable("routes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  cityId: integer("city_id").notNull().references(() => cities.id),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  audience: text("audience"),
  durationMinutes: integer("duration_minutes").notNull(),
  isPublished: integer("is_published", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
  uniqueIndex("idx_routes_slug").on(table.slug),
  index("idx_routes_city_published").on(table.cityId, table.isPublished),
]);

export const routeStops = sqliteTable("route_stops", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  routeId: integer("route_id").notNull().references(() => routes.id, { onDelete: "cascade" }),
  museumId: integer("museum_id").notNull().references(() => museums.id),
  position: integer("position").notNull(),
  arrivalTime: text("arrival_time"),
  stayMinutes: integer("stay_minutes").notNull(),
  note: text("note"),
}, (table) => [
  uniqueIndex("idx_route_stops_position").on(table.routeId, table.position),
]);

export const communityUsers = sqliteTable("community_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  phone: text("phone").notNull(),
  passwordHash: text("password_hash").notNull(),
  passwordSalt: text("password_salt").notNull(),
  passwordIterations: integer("password_iterations").notNull().default(210000),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [uniqueIndex("idx_community_users_phone").on(table.phone)]);

export const communitySessions = sqliteTable("community_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  userId: integer("user_id").notNull().references(() => communityUsers.id, { onDelete: "cascade" }),
  expiresAt: text("expires_at").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [index("idx_community_sessions_user").on(table.userId), index("idx_community_sessions_expiry").on(table.expiresAt)]);

export const museumReviews = sqliteTable("museum_reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  museumSlug: text("museum_slug").notNull(),
  userId: integer("user_id").notNull().references(() => communityUsers.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [
  uniqueIndex("idx_museum_reviews_user_museum").on(table.userId, table.museumSlug),
  index("idx_museum_reviews_museum_updated").on(table.museumSlug, table.updatedAt),
]);

export const communityLoginAttempts = sqliteTable("community_login_attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  phone: text("phone").notNull(),
  ipAddress: text("ip_address").notNull(),
  attemptedAt: text("attempted_at").notNull().default(sql`CURRENT_TIMESTAMP`),
}, (table) => [index("idx_login_attempts_phone_ip_time").on(table.phone, table.ipAddress, table.attemptedAt)]);
