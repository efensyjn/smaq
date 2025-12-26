import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';

export const messages = pgTable("messages", {
  id: uuid('id').defaultRandom().primaryKey(),
  author: varchar('author', { length: 20 }).notNull(),
  content: varchar('content', { length: 250 }).notNull(),
  timestamp: timestamp('timestamp').defaultNow()
});
