import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const incidents = pgTable('incidents', {
  id: serial('id').primaryKey(),
  description: text('description').notNull(),
  userId: integer('user_id').notNull(),
  imgURL: text('img_url'),
  videoURL: text('video_url'),
  date: timestamp('date').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});