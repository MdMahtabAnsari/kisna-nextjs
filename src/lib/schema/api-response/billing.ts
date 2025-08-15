import { z } from "zod/v4";
import { paginationSchema } from "@/lib/schema/page";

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
