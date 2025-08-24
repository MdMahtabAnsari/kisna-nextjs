import { z } from "zod/v4";

export const emailSchema = z.email({ error: "Invalid email format" });
export type EmailSchema = z.infer<typeof emailSchema>;


export const emailObjectSchema = z.object({
    email: emailSchema,
});
export type EmailObjectSchema = z.infer<typeof emailObjectSchema>;


export const phone = z.string().length(10, "Phone number must be exactly 10 digits").regex(/^\d{10}$/, "Phone number must contain only digits");
export const userId = z.string().min(1, "User ID is required").max(50, "User ID must be at most 50 characters long").regex(/^[a-zA-Z0-9_-]+$/, "User ID must contain only letters, numbers, underscores, or hyphens");
export const aadhaarNumber = z.string().length(12, "Aadhaar number must be exactly 12 digits").regex(/^\d{12}$/, "Aadhaar number must contain only digits");
export const name = z.string().min(3, "Name must be at least 3 characters long").max(50, "Name must be at most 50 characters long").regex(/^[a-zA-Z\s]+$/, "Name must contain only letters and spaces");