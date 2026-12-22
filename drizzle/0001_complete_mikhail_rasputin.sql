CREATE TABLE `file` (
	`id` text PRIMARY KEY DEFAULT '502c07ee-e6e4-441d-880f-d03a4776930b' NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`parent` text DEFAULT '<root>' NOT NULL,
	`size` integer NOT NULL,
	`type` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`shared` boolean DEFAULT false NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `unique_file` ON `file` (`user_id`,`name`,`parent`);