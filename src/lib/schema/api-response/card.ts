import { z } from 'zod/v4';
import { paginationSchema } from "@/lib/schema/page";
import { cardStatusEnum } from "@/lib/schema/card";
import { documentSchema } from '@/lib/schema/api-response/document';
import { cardInformation } from '@/lib/schema/api-response/billing';
import { cardTypeEnum } from '@/lib/schema/card';

export const ActiveCardsCountWithPercentageChangeSchema = z.object({
    totalCards: z.number(),
    percentageChange: z.number()
});


export type ActiveCardsCountWithPercentageChangeSchema = z.infer<typeof ActiveCardsCountWithPercentageChangeSchema>;

const cardSchema = z.object({
    id: z.uuid(),
    cardNumber: z.string(),
    createdAt: z.date(),
    user: z.object({
        name: z.string(),
    }),
    points: z.number(),
    status: cardStatusEnum,
    type: cardTypeEnum,
});

export const cardSchemaWithPagination = z.object({
    cards: z.array(cardSchema),
    pagination: paginationSchema
})

export type CardSchema = z.infer<typeof cardSchema>;

export type CardSchemaWithPagination = z.infer<typeof cardSchemaWithPagination>;


export const cardPendingSchema = z.object({
    id: z.uuid(),
    createdAt: z.date(),
    cardNumber: z.string(),
    user: z.object({
        name: z.string(),
        phone: z.string(),
        aadhaarNumber: z.string().nullable(),
        userId: z.string(),
        email: z.email(),
        documents: z.array(documentSchema)
    })
});

export type CardPendingSchema = z.infer<typeof cardPendingSchema>;

export const cardPendingSchemaWithPagination = z.object({
    cards: z.array(cardPendingSchema),
    pagination: paginationSchema
});

export type CardPendingSchemaWithPagination = z.infer<typeof cardPendingSchemaWithPagination>;


export const information = cardInformation.omit({lastActivity: true}).extend({
    points: z.number(),
    type: cardTypeEnum,
    expiryDate: z.date(),
    url: z.url()
});

export type Information = z.infer<typeof information>;