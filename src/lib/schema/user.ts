import { z } from 'zod/v4';
import { role, userStatus } from "@/lib/schema/auth";
import { page, limit } from "@/lib/schema/page";

export const userFilter = z.object({
    identifier: z.string().optional(),
    role: role.optional(),
    status: userStatus.optional(),
    page,
    limit
})

export type UserFilter = z.infer<typeof userFilter>;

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

    aadhaarNumber: z.string()
        .refine((val) => val === "" || (val.length === 12 && /^[0-9]+$/.test(val)), {
            message: "Aadhaar number must be exactly 12 digits or empty"
        }),

    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(100, "Password must be less than 100 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
            "Password must contain at least one uppercase, one lowercase, one number, and one special character"
        ),

    role: role,

    address: z.string()
        .refine((val) => val === "" || val.length <= 500, {
            message: "Address must be less than 500 characters"
        }),

    userId: z.string()
        .min(3, "User ID must be at least 3 characters")
        .max(100, "User ID must be less than 100 characters")
        .regex(/^[a-zA-Z0-9_]+$/, "User ID must only contain letters, numbers, and underscores"),
}).refine((data) => {
    if (data.role === 'USER') {
        return data.aadhaarNumber && data.aadhaarNumber.length === 12;
    }
    return true;
}, {
    message: "Aadhaar number is required for users",
    path: ["aadhaarNumber"]
}).refine((data) => {
    if (data.role === 'USER') {
        return data.address && data.address.length > 0;
    }
    return true;
}, {
    message: "Address is required for users",
    path: ["address"]
})

export type UserSchema = z.infer<typeof userSchema>;

// Updated document schema with URL validation
export const createUserDocumentsSchema = z.object({
    photo: z.url("Invalid URL"),
    aadhaarFront: z.string()
        .refine((val) => val === "" || z.url().safeParse(val).success, {
            message: "Aadhaar front must be a valid URL or empty"
        })
        .optional(),
    aadhaarBack: z.string()
        .refine((val) => val === "" || z.url().safeParse(val).success, {
            message: "Aadhaar back must be a valid URL or empty"
        })
        .optional()
})

export const createUserSchema = z.object({
    user: userSchema,
    documents: createUserDocumentsSchema
}).refine((data) => {
    // USER role must provide all documents
    if (data.user.role === 'USER') {
        return data.documents.aadhaarFront &&
            data.documents.aadhaarFront.length > 0 &&
            z.string().url().safeParse(data.documents.aadhaarFront).success;
    }
    return true;
}, {
    message: "Aadhaar front document with valid URL is required for users",
    path: ["documents", "aadhaarFront"]
}).refine((data) => {
    if (data.user.role === 'USER') {
        return data.documents.aadhaarBack &&
            data.documents.aadhaarBack.length > 0 &&
            z.string().url().safeParse(data.documents.aadhaarBack).success;
    }
    return true;
}, {
    message: "Aadhaar back document with valid URL is required for users",
    path: ["documents", "aadhaarBack"]
}).refine((data) => {
    // ADMIN/SHOP_OWNER must provide aadhaar documents if they entered aadhaar number
    if ((data.user.role === 'ADMIN' || data.user.role === 'SHOP_OWNER') &&
        data.user.aadhaarNumber &&
        data.user.aadhaarNumber.length > 0) {
        const frontValid = data.documents.aadhaarFront &&
            data.documents.aadhaarFront.length > 0 &&
            z.string().url().safeParse(data.documents.aadhaarFront).success;
        const backValid = data.documents.aadhaarBack &&
            data.documents.aadhaarBack.length > 0 &&
            z.string().url().safeParse(data.documents.aadhaarBack).success;
        return frontValid && backValid;
    }
    return true;
}, {
    message: "Valid Aadhaar document URLs are required when Aadhaar number is provided",
    path: ["documents"]
})

export type CreateUserSchema = z.infer<typeof createUserSchema>;


export const identifierObj = z.object({
    email:z.email().optional(),
    phone:z.string().length(10).regex(/^[0-9]+$/, "Phone number must only contain digits").optional(),
    aadhaarNumber:z.string().length(12).regex(/^[0-9]+$/, "Aadhaar number must only contain digits").optional(),
    userId:z.string()
    .min(3, "User ID must be at least 3 characters")
    .max(100, "User ID must be less than 100 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "User ID must only contain letters, numbers, and underscores").optional(),
}).refine((data) => {
    return Object.values(data).some((value) => value !== undefined);
}, {
    message: "At least one identifier must be provided",
    path: ["identifier"]
});

export type IdentifierObj = z.infer<typeof identifierObj>;
