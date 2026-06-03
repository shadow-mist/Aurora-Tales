CREATE TYPE "public"."story_length" AS ENUM('short', 'medium', 'long');--> statement-breakpoint
CREATE TABLE "stories_table" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"userId" text NOT NULL,
	"title" text NOT NULL,
	"story" text NOT NULL,
	"genre" text NOT NULL,
	"keywords" text[] NOT NULL,
	"length" "story_length" DEFAULT 'medium' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
