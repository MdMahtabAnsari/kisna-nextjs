import { z } from 'zod/v4'
import { page, limit } from "@/lib/schema/page"


export const cardStatusEnum = z.enum(['PENDING', 'ACTIVE', 'BLOCKED', 'EXPIRED', 'REJECTED']);
export type CardStatusEnum = z.infer<typeof cardStatusEnum>;

export const cardFilter = z.object({
    identifier: z.string().optional(),
    status: cardStatusEnum.optional(),
    page,
    limit
});

export const cardPendingSchema = cardFilter.omit({ status: true });

export type CardPendingSchema = z.infer<typeof cardPendingSchema>;

export type CardFilter = z.infer<typeof cardFilter>;

export const cardStatusFilter = z.object({
    status: cardStatusEnum.optional(),
});

export type CardStatusFilter = z.infer<typeof cardStatusFilter>;

export const cardNo = z.string().length(16, "Card number must be 16 characters long").regex(/^\d+$/, "Card number must contain only digits");

export const cardNoObj = z.object({
    cardNo
});

export type CardNoObj = z.infer<typeof cardNoObj>;

export const cardTypeEnum = z.enum(['STANDARD', 'PREMIUM', 'VIP']);


export type CardTypeEnum = z.infer<typeof cardTypeEnum>;

export const cardTypeObj = z.object({
    type: cardTypeEnum
});

export type CardTypeObj = z.infer<typeof cardTypeObj>;

export const createCardSchema = z.object({
    cardNo: cardNo,
    type: cardTypeEnum,
    userId: z.uuid(),
    shopId: z.uuid(),
   points: z.string()
    .regex(/^\d+(\.\d{1,2})?$/, "Points must be a positive number with up to 2 decimal places")
    .min(0, "Points must be at least 1 character")
    .optional(),
});

export type CreateCardSchema = z.infer<typeof createCardSchema>;
