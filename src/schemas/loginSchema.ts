import { z } from 'zod';

export const loginSchema = z.object({
    phone: z.string().min(1, "Phone number is required").regex(/^[0-9]+$/, "Phone number must be digits only"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
