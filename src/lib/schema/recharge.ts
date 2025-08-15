import { z } from 'zod/v4';
import { page, limit } from '@/lib/schema/page';
import { dayEnum } from '@/lib/schema/day';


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
