import { z } from 'zod';

export const verifySchema = z.object({
    code: z.string()
        .length(6, "Verification code must be exactly 6 digits")
        .regex(/^[0-9]+$/, "Verification code must be digits only"),
});

export type VerifyFormData = z.infer<typeof verifySchema>;
