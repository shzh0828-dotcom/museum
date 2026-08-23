CREATE TABLE `cities` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`region` text NOT NULL,
	`is_published` integer DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_cities_slug` ON `cities` (`slug`);--> statement-breakpoint
CREATE TABLE `exhibitions` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`museum_id` integer NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`type` text NOT NULL,
	`summary` text NOT NULL,
	`editor_reason` text,
	`starts_at` text,
	`ends_at` text,
	`ticket_price` text,
	`reservation_note` text,
	`source_url` text,
	`verified_at` text,
	`is_published` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`museum_id`) REFERENCES `museums`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_exhibitions_slug` ON `exhibitions` (`slug`);--> statement-breakpoint
CREATE INDEX `idx_exhibitions_museum_published` ON `exhibitions` (`museum_id`,`is_published`);--> statement-breakpoint
CREATE INDEX `idx_exhibitions_end_date` ON `exhibitions` (`ends_at`);--> statement-breakpoint
CREATE TABLE `highlights` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`museum_id` integer NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`period` text,
	`category` text,
	`short_intro` text NOT NULL,
	`story` text,
	`gallery_location` text,
	`is_on_display` integer DEFAULT true NOT NULL,
	`source_url` text,
	`verified_at` text,
	`is_published` integer DEFAULT false NOT NULL,
	FOREIGN KEY (`museum_id`) REFERENCES `museums`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_highlights_slug` ON `highlights` (`slug`);--> statement-breakpoint
CREATE INDEX `idx_highlights_museum_published` ON `highlights` (`museum_id`,`is_published`);--> statement-breakpoint
CREATE TABLE `museum_tags` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`museum_id` integer NOT NULL,
	`label` text NOT NULL,
	`kind` text DEFAULT 'feature' NOT NULL,
	FOREIGN KEY (`museum_id`) REFERENCES `museums`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_museum_tags_museum` ON `museum_tags` (`museum_id`);--> statement-breakpoint
CREATE TABLE `museums` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`city_id` integer NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`area` text NOT NULL,
	`category` text NOT NULL,
	`summary` text NOT NULL,
	`editor_verdict` text NOT NULL,
	`score` real NOT NULL,
	`collection_score` real NOT NULL,
	`exhibition_score` real NOT NULL,
	`experience_score` real NOT NULL,
	`family_score` real NOT NULL,
	`destination_score` real NOT NULL,
	`visit_minutes_min` integer NOT NULL,
	`visit_minutes_max` integer NOT NULL,
	`address` text,
	`opening_hours` text,
	`ticket_price` text,
	`reservation_url` text,
	`official_url` text,
	`source_url` text,
	`verified_at` text,
	`visual_theme` text DEFAULT 'bronze' NOT NULL,
	`is_published` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`city_id`) REFERENCES `cities`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_museums_slug` ON `museums` (`slug`);--> statement-breakpoint
CREATE INDEX `idx_museums_city_published` ON `museums` (`city_id`,`is_published`);--> statement-breakpoint
CREATE INDEX `idx_museums_category` ON `museums` (`category`);--> statement-breakpoint
CREATE TABLE `route_stops` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`route_id` integer NOT NULL,
	`museum_id` integer NOT NULL,
	`position` integer NOT NULL,
	`arrival_time` text,
	`stay_minutes` integer NOT NULL,
	`note` text,
	FOREIGN KEY (`route_id`) REFERENCES `routes`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`museum_id`) REFERENCES `museums`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_route_stops_position` ON `route_stops` (`route_id`,`position`);--> statement-breakpoint
CREATE TABLE `routes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`city_id` integer NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`summary` text NOT NULL,
	`audience` text,
	`duration_minutes` integer NOT NULL,
	`is_published` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`city_id`) REFERENCES `cities`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_routes_slug` ON `routes` (`slug`);--> statement-breakpoint
CREATE INDEX `idx_routes_city_published` ON `routes` (`city_id`,`is_published`);
--> statement-breakpoint
INSERT INTO `cities` (`slug`, `name`, `region`, `is_published`) VALUES ('shanghai', '上海', '长三角', true);
--> statement-breakpoint
PRAGMA optimize;
