import { z } from 'zod/v4';


export const userSchema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters")
        .max(100, "Name must be less than 100 characters")
        .regex(/^[a-zA-Z\s]+$/, "Name must only contain letters and spaces"),

    email: z.email("Invalid email format")
        .max(100, "Email must be less than 100 characters"),

    phone: z.string()
        .length(10, "Phone number must be exactly 10 digits")
        .regex(/^[0-9]+$/, "Phone number must only contain digits"),

    aadhaarNumber: z.string().length(12, "Aadhaar number must be exactly 12 digits").regex(/^[0-9]+$/, "Aadhaar number must only contain digits"),

    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(100, "Password must be less than 100 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
            "Password must contain at least one uppercase, one lowercase, one number, and one special character"
        ),

    address: z.string().min(3, "Address must be at least 3 characters").max(500, "Address must be less than 500 characters"),
    userId: z.string()
        .min(3, "User ID must be at least 3 characters")
        .max(100, "User ID must be less than 100 characters")
        .regex(/^[a-zA-Z0-9_]+$/, "User ID must only contain letters, numbers, and underscores"),
})

export const createUserDocumentsSchema = z.object({
    photo: z.url("Invalid URL"),
    aadhaarFront: z.url("Invalid URL"),
    aadhaarBack: z.url("Invalid URL")
})

export const createUserSchema = z.object({
    user: userSchema,
    documents: createUserDocumentsSchema
})


export type CreateUserSchema = z.infer<typeof createUserSchema>;
