import { z } from 'zod/v4';
import { rechargeStatusEnum } from '@/lib/schema/recharge';
import { shopByIdAndName } from '@/lib/schema/api-response/shop';
import { paginationSchema } from "@/lib/schema/page";

export const transectionPercentageChangeSchema = z.object({
    totalRevenue: z.number(),
    percentageChange: z.number()
});

export type TransectionPercentageChangeSchema = z.infer<typeof transectionPercentageChangeSchema>;


export const transectionCountTodaySchema = z.object({
    totalTransections: z.number()
});

export const transectionCountTodayPercentageChangeSchema = transectionCountTodaySchema.extend({
    percentageChange: z.number()
});

export const avgTransectionAmountPercentageChange = z.object({
    totalAmount: z.number(),
    percentageChange: z.number()
});

export type AvgTransectionAmountPercentageChange = z.infer<typeof avgTransectionAmountPercentageChange>;

export type TransectionCountTodayPercentageChangeSchema = z.infer<typeof transectionCountTodayPercentageChangeSchema>;

export type TransectionCountTodaySchema = z.infer<typeof transectionCountTodaySchema>;


export const revenueTodaySchema = z.object({
    totalRevenue: z.number()
});

export type RevenueTodaySchema = z.infer<typeof revenueTodaySchema>;

const cardSchema = z.object({
    id: z.uuid(),
    cardNumber: z.string(),
    cardHolder: z.string(),
    user: z.object({
        id: z.uuid(),
        userId: z.string()
    }),
});


export const transectionFilter = z.object({
    id: z.uuid(),
    status: rechargeStatusEnum,
    card: cardSchema,
    createdAt: z.date(),
    shop: shopByIdAndName,
    productName: z.string(),
    productPrice: z.number(),
    pointsUsed: z.number(),
    quantity: z.number(),
});

export type TransectionFilter = z.infer<typeof transectionFilter>;

export const transectionWithPaginationSchema = z.object({
    transections: z.array(transectionFilter),
    pagination: paginationSchema
});

export type TransectionWithPaginationSchema = z.infer<typeof transectionWithPaginationSchema>;
