import { messages } from '../schema';

import { createInsertSchema } from 'drizzle-zod';
import { db } from '../';
//import { z } from 'zod';

export const msgsZ = createInsertSchema(messages).omit({
  id: true,
  timestamp: true
});

export type msgType = typeof messages.$inferInsert;

export const insertMessage = async (msg: msgType) => {
  const [row] = await db.insert(messages).values(msg).returning();
  return row;
}
