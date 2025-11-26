import {z} from "zod/v4";
import { pageLimitSchema } from "./page";
import { dayEnum } from "./day";
import { OrderStatusName } from "@/generated/prisma/client";

export const orderStatus = z.enum(OrderStatusName);

export const orderFilter = pageLimitSchema.extend({
    indentifier: z.string().optional(),
    status: z.enum(OrderStatusName).optional(),
    days: dayEnum.optional(),
});

export type OrderFilter = z.infer<typeof orderFilter>;