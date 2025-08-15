import { z } from 'zod/v4'
import { page, limit} from "@/lib/schema/page"


export const cardStatusEnum = z.enum(['PENDING', 'ACTIVE', 'BLOCKED', 'EXPIRED','REJECTED']);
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


