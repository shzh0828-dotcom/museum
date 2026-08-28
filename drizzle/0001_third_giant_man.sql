CREATE TABLE `community_login_attempts` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`phone` text NOT NULL,
	`ip_address` text NOT NULL,
	`attempted_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `idx_login_attempts_phone_ip_time` ON `community_login_attempts` (`phone`,`ip_address`,`attempted_at`);--> statement-breakpoint
CREATE TABLE `community_sessions` (
	`token_hash` text PRIMARY KEY NOT NULL,
	`user_id` integer NOT NULL,
	`expires_at` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `community_users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `idx_community_sessions_user` ON `community_sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `idx_community_sessions_expiry` ON `community_sessions` (`expires_at`);--> statement-breakpoint
CREATE TABLE `community_users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`phone` text NOT NULL,
	`password_hash` text NOT NULL,
	`password_salt` text NOT NULL,
	`password_iterations` integer DEFAULT 210000 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_community_users_phone` ON `community_users` (`phone`);--> statement-breakpoint
CREATE TABLE `museum_reviews` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`museum_slug` text NOT NULL,
	`user_id` integer NOT NULL,
	`rating` integer NOT NULL,
	`comment` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `community_users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `idx_museum_reviews_user_museum` ON `museum_reviews` (`user_id`,`museum_slug`);--> statement-breakpoint
CREATE INDEX `idx_museum_reviews_museum_updated` ON `museum_reviews` (`museum_slug`,`updated_at`);