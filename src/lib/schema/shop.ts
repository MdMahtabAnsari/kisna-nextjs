import { z } from 'zod/v4';
import { cardFilter } from "@/lib/schema/card";
import { identifierObj } from './user';
import { ShopStatus } from '@/generated/prisma/client';

export const shopFilter = cardFilter.omit({ status: true });
export type ShopFilter = z.infer<typeof shopFilter>;

export const shopStatusEnum = z.enum(ShopStatus, { error: "Invalid shop status" });
export type ShopStatusEnum = z.infer<typeof shopStatusEnum>;



export const createShopSchema = z.object({
    name: z.string().min(3, "Shop name must be at least 3 characters long").max(100, "Shop name must be at most 100 characters long").regex(/^[a-zA-Z0-9\s]+$/, "Shop name must only contain letters, numbers, and spaces"),
    ownerId: z.uuid("Invalid owner ID"),
    address: z.string().max(255, "Address must be at most 255 characters long"),
    phone: z.string().length(10, "Phone number must be exactly 10 digits").regex(/^[0-9]+$/, "Phone number must only contain digits"),
    email: z.email(),
    description: z.string().max(500, "Description must be at most 500 characters long").optional(),
    photo: z.url().optional(),
    categoryId: z.uuid("Invalid category ID"),
    gstNumber: z.string().refine((val) => val === "" ||
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(val),
        { error: "Invalid GST number format" }
    ).optional(),
    licenseNumber: z.string().refine((val) => val === "" || /^[A-Z0-9\/\-]{5,25}$/.test(val), {
        error: "Invalid Business/Shop License Number format"
    }).optional(),

});

export type CreateShopSchema = z.infer<typeof createShopSchema>;


export const shopIdentifier = identifierObj.omit({userId:true,aadhaarNumber:true});

export type ShopIdentifier = z.infer<typeof shopIdentifier>;


export const bussinessIdentifier = z.object({
    gstNumber:z.string().regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, "Invalid GST number format").optional(),
    licenseNumber:z.string().regex(/^[A-Z0-9\/\-]{5,25}$/,"Invalid Business/Shop License Number format").optional(),
}).refine((data) => {
    return Object.values(data).some((value) => value !== undefined);
}, {
    message: "At least one identifier must be provided",
    path: ["identifier"]
});

export type BussinessIdentifier = z.infer<typeof bussinessIdentifier>;
