import {z} from "zod/v4"
import { shopStatusEnum } from "@/lib/schema/shop";
import {paginationSchema} from "@/lib/schema/page";



export const ShopCountWithThisMonthSchema = z.object({
    totalShops: z.number(),
    thisMonthShops: z.number()
});

export type ShopCountWithThisMonthSchema = z.infer<typeof ShopCountWithThisMonthSchema>;

export const shopFilterSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    address: z.string(),
    phone: z.string(),
    status: shopStatusEnum,
    createdAt: z.date(),
    owner: z.object({
        id: z.uuid(),
        name: z.string(),
        userId: z.string()
    })
});

export type ShopFilterSchema = z.infer<typeof shopFilterSchema>;

export const shopFilterWithPaginationSchema = z.object({
    pagination: paginationSchema,
    shops: z.array(shopFilterSchema)
});

export type ShopFilterWithPaginationSchema = z.infer<typeof shopFilterWithPaginationSchema>;

export const shopByIdAndName = z.object({
    id: z.uuid(),
    name: z.string()
});

export type ShopByIdAndName = z.infer<typeof shopByIdAndName>;