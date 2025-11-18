import {z} from 'zod/v4';
import { Content } from '@tiptap/react';
import { id } from './common';
import { MediaType } from '../../../generated/prisma';
import { zfd } from 'zod-form-data';
import { page, pageLimitSchema } from './page';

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
    media: z.array(z.file().refine((file) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'video/mp4'];
        return file.size <= 20 * 1024 * 1024 && allowedTypes.includes(file.type);
    }, "File must be an image (jpeg, png, gif) or a video (mp4) and less than 20MB")).min(2, "At least two media files are required").max(5, "You can upload up to 5 media files"),
});



export type CreateProductSchema = z.infer<typeof createProductSchema>;

export const createProductServerSideSchema = zfd.formData(
    createProductSchema.extend({
        description: zfd.text(),
    })
);

export type CreateProductServerSide = z.infer<typeof createProductServerSideSchema>;

export const productWithPageLimitParams = pageLimitSchema.extend({
    productId: id,
});

export type ProductWithPageLimitParams = z.infer<typeof productWithPageLimitParams>;


export const productFilter = pageLimitSchema.extend({
    indentifier: z.string().optional(),
});

export type ProductFilter = z.infer<typeof productFilter>;




