import { z } from 'zod';

export const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(1, "Phone number is required").regex(/^[0-9]+$/, "Phone number must be digits only"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
