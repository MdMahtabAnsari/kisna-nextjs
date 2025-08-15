import {z} from "zod/v4";
import { rechargeStatusEnum } from "@/lib/schema/recharge";
import { paginationSchema } from "@/lib/schema/page";

export const todayRechargeSchema = z.object({
    totalRecharges: z.number()
});

export type TodayRechargeSchema = z.infer<typeof todayRechargeSchema>;

export const cardSchema = z.object({
    user: z.object({
        id: z.uuid(),
        userId: z.uuid()
    }),
    id: z.uuid(),
    cardNumber: z.string(),
    cardHolder: z.string()
});

const paymentSchema = z.object({
    status: rechargeStatusEnum,
    id: z.uuid(),
    paymentId: z.string().nullable(),
    amount: z.number()
});

const rechargeBySchema = z.object({
    id: z.uuid(),
    name: z.string()
});

export const rechargeFilter=z.object({
    card: cardSchema,
    payment: paymentSchema.nullable(),
    id: z.uuid(),
    points: z.number(),
    createdAt: z.date(),
    rechargeBy: rechargeBySchema
});

export type RechargeFilter = z.infer<typeof rechargeFilter>;

export const rechargeWithPaginationSchema = z.object({
    pagination: paginationSchema,
    recharges: z.array(rechargeFilter)
});

export type RechargeWithPaginationSchema = z.infer<typeof rechargeWithPaginationSchema>;

// id: string;
//     card: {
//         user: {
//             id: string;
//             userId: string;
//         };
//         id: string;
//         cardNumber: string;
//     };
//     payment: {
//         id: string;
//         status: $Enums.PaymentStatus;
//         paymentId: string | null;
//         amount: Decimal;
//     } | null;
//     rechargeBy: {
//         id: string;
//         name: string;
//     };
//     points: Decimal;
//     createdAt: Date;