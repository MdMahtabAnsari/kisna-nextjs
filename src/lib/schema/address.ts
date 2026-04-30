import { z } from 'zod/v4';

export const createAddressSchema = z.object({
    addressLine: z.string().min(5, "Address line is required").max(200, "Address line must be at most 200 characters"),
    city: z.string().min(2, "City is required").max(100, "City must be at most 100 characters"),
    state: z.string().min(2, "State is required").max(100, "State must be at most 100 characters").regex(/^[a-zA-Z\s]+$/, "State can only contain letters and spaces"),
    postalCode: z
        .string()
        .regex(/^[1-9][0-9]{5}$/, "Invalid PIN code (must be 6 digits and cannot start with 0)"),
    country: z.string().min(2, "Country is required").max(100, "Country must be at most 100 characters"),
});