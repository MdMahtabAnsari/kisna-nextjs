import {z} from 'zod/v4';
import { Content } from '@tiptap/react';
import { id } from './common';
import { MediaType } from '@/generated/prisma/client';
import { pageLimitSchema } from './page';

export const productMedia = z.object({
    url: z.url(),
    type:z.enum(MediaType),
});

export const createProductSchema = z.object({
    name: z.string().min(5, "Product name is required").max(500, "Product name must be at most 500 characters"),
    description: z.custom<Content>(),
    price:z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid price format"),
    quantity: z.string().regex(/^\d+$/, "Quantity must be a valid integer"),
    pickupAddressId:id,
    media: z.array(productMedia).min(1, "At least one media item is required").max(10, "A maximum of 10 media items are allowed"),
});



export type CreateProductSchema = z.infer<typeof createProductSchema>;

export const createProductServerSideSchema = createProductSchema.omit({
    description: true,
}).extend({
    description: z.string().min(20, "Description is required").max(5000, "Description must be at most 5000 characters"),
});

export type CreateProductServerSide = z.infer<typeof createProductServerSideSchema>;

export const productWithPageLimitParams = pageLimitSchema.extend({
    productId: id,
});

export type ProductWithPageLimitParams = z.infer<typeof productWithPageLimitParams>;


export const productFilter = pageLimitSchema.extend({
    indentifier: z.string().optional(),
});

export type ProductFilter = z.infer<typeof productFilter>;

export const editProductSchema = createProductSchema.partial().extend({
    id: id,
});

export type EditProductSchema = z.infer<typeof editProductSchema>;

export const editProductServerSideSchema = createProductServerSideSchema.partial().extend({
    id: id,
});

export type EditProductServerSide = z.infer<typeof editProductServerSideSchema>;



