import { z } from 'zod';

export const createAccountSchema = z.object({
    name: z.string()
        .min(1, 'Name is required')
        .max(10, 'Name must be at most 10 characters')
        .regex(/^[a-zA-Z]+$/, 'Name must contain only letters'),
});

export type CreateAccountFormData = z.infer<typeof createAccountSchema>;
