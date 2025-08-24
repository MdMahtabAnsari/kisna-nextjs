import { z } from "zod/v4";
import { paginationSchema } from "@/lib/schema/page";
import { rechargeStatusEnum } from "@/lib/schema/recharge";
import { cardStatusEnum } from "@/lib/schema/card";


export const shopPerformanceSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    todayRevenue: z.number(),
    monthRevenue: z.number(),
    todayTransactionCount: z.number(),
    lastTransaction: z.date().nullable()
});

export const shopPerformanceWithPaginationSchema = z.object({
    shops: z.array(shopPerformanceSchema),
    pagination: paginationSchema
});
export type ShopPerformanceSchema = z.infer<typeof shopPerformanceSchema>;
export type ShopPerformanceWithPaginationSchema = z.infer<typeof shopPerformanceWithPaginationSchema>;

const cardSchema = z.object({
    id: z.string(),
    cardNumber: z.string(),
    cardHolder: z.string(),
    user: z.object({
        id: z.string(),
        userId: z.string()
    })
});

export const billingFilter = z.object({
    card: cardSchema,
    id: z.string(),
    productPrice: z.number(),
    pointsUsed: z.number(),
    status: rechargeStatusEnum,
    productName: z.string(),
    createdAt: z.date(),
    total: z.number(),
    quantity: z.number()
});


export type BillingFilter = z.infer<typeof billingFilter>;


export const billingWithPaginationSchema = z.object({
    transections: z.array(billingFilter),
    pagination: paginationSchema
});

export type BillingWithPaginationSchema = z.infer<typeof billingWithPaginationSchema>;

export const cardInformation = z.object({
    lastActivity: z.date().nullable(),
    id: z.uuid(),
    status: cardStatusEnum,
    user: z.object({
        id: z.uuid(),
        userId: z.string()
    }),
    cardNumber: z.string(),
    cardHolder: z.string()
});

export type CardInformation = z.infer<typeof cardInformation>;

export const cardStatistics = z.object({
    totalPointsSpent: z.number(),
    totalRecharges: z.number(),
    id: z.uuid(),
    cardNumber: z.string(),
    points: z.number()
});

export type CardStatistics = z.infer<typeof cardStatistics>;


export const rechargeActivity = z.object({
    createdAt:z.date(),
    id:z.uuid(),
    points:z.number(),
    payment: z.object({
        status: rechargeStatusEnum,
        id: z.uuid,
        amount: z.number()
    }).nullable()
});

export type RechargeActivity = z.infer<typeof rechargeActivity>;


export const rechargeActivityWithPagination = z.object({
    activities: z.array(rechargeActivity),
    pagination: paginationSchema
});

export type RechargeActivityWithPagination = z.infer<typeof rechargeActivityWithPagination>;

export const transectionActivity = z.object({
    status:rechargeStatusEnum,
    id:z.uuid(),
    createdAt:z.date(),
    productPrice:z.number(),
    productName:z.string(),
    pointsUsed: z.number(),
    quantity: z.number(),
    total: z.number(),
    shop: z.object({
        id: z.string(),
        name: z.string()
    })
});

export type TransectionActivity = z.infer<typeof transectionActivity>;

export const transectionActivityWithPagination = z.object({
    activities: z.array(transectionActivity),
    pagination: paginationSchema
});

export type TransectionActivityWithPagination = z.infer<typeof transectionActivityWithPagination>;
