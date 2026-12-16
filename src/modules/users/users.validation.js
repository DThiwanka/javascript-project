import { z } from 'zod';

const userId = z.coerce.number().int().positive();
const email = z.string().trim().email().max(254).transform((value) => value.toLowerCase());

export const userIdSchema = z.object({
  params: z.object({ id: userId })
});

export const updateUserSchema = z.object({
  params: z.object({ id: userId }),
  body: z.object({
    name: z.string().trim().min(1).max(100).optional(),
    email: email.optional()
  }).refine((body) => Object.keys(body).length > 0, {
    message: 'Provide at least one field to update'
  })
});
