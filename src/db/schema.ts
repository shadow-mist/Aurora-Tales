import { integer, pgEnum, pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users_table", {
    id: serial().primaryKey(),
    name: text().notNull(),
    age: integer().notNull(),
    email: text().notNull().unique(),
});

export const storyLengthEnum = pgEnum("story_length", ["short", "medium", "long"]);

export const storiesTable = pgTable("stories_table", {
    id: uuid().primaryKey().defaultRandom(),
    userId: text().notNull(),
    title: text().notNull(),
    story: text().notNull(),
    genre: text().notNull(),
    keywords: text().array().notNull(),
    length: storyLengthEnum().notNull().default("medium"),
    createdAt: timestamp().notNull().defaultNow(),
});
