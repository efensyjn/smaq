import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';

export const messages = pgTable("messages", {
  id: uuid().defaultRandom().primaryKey(),
  author: varchar({ length: 20 }).notNull(),
  content: varchar({ length: 250 }).notNull(),
  timestamp: timestamp().defaultNow()
});

export const msgsZ = createInsertSchema(messages).omit({
  id: true,
  timestamp: true
});
