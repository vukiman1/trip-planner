CREATE TABLE `trip_items` (
	`id` text PRIMARY KEY NOT NULL,
	`trip_id` text NOT NULL,
	`day_number` integer NOT NULL,
	`time` text NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`planned_amount` integer NOT NULL,
	`actual_amount` integer,
	`is_paid` integer NOT NULL,
	`note` text NOT NULL,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`trip_id`) REFERENCES `trips`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `trip_items_trip_id_index` ON `trip_items` (`trip_id`);--> statement-breakpoint
CREATE TABLE `trips` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`start_date` text,
	`day_count` integer NOT NULL,
	`budget` integer,
	`cover` text NOT NULL,
	`created_at` integer NOT NULL
);
