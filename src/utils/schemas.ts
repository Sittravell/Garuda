import { z } from 'zod';

export const loginSchema = z.object({
    phone: z.string().min(1, "Phone number is required").regex(/^[0-9]+$/, "Phone number must be digits only"),
});

export const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().min(1, "Phone number is required").regex(/^[0-9]+$/, "Phone number must be digits only"),
});

export const verifySchema = z.object({
    code: z.string()
        .length(6, "Verification code must be exactly 6 digits")
        .regex(/^[0-9]+$/, "Verification code must be digits only"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type VerifyFormData = z.infer<typeof verifySchema>;
