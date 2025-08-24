import { z } from 'zod/v4';
import { page, limit } from '@/lib/schema/page';
import { dayEnum } from '@/lib/schema/day';
import { cardNo } from '@/lib/schema/card';

export const rechargeStatusEnum = z.enum([
    "PENDING",
    "COMPLETED",
    "FAILED",
    "CANCELLED",
    "REFUNDED"
]);

export const rechargeFilter = z.object({
    identifier: z.string().optional(),
    status: rechargeStatusEnum.optional(),
    days: dayEnum.optional(),
    page: page,
    limit: limit
});

export type RechargeFilter = z.infer<typeof rechargeFilter>;

export type RechargeStatusEnum = z.infer<typeof rechargeStatusEnum>;


export const createPayment = z.object({
    cardNo: cardNo,
    amount: z.number().min(1),
})

export type CreatePayment = z.infer<typeof createPayment>;

export const verifyPayment = z.object({
    paymentId: z.string(),
    orderId: z.string(),
    signature: z.string()
});


export type VerifyPayment = z.infer<typeof verifyPayment>;