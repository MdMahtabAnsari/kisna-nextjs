import { z } from "zod/v4";
import { rechargeFilter } from "@/lib/schema/recharge";
import { cardNo } from "@/lib/schema/card";

export const activityEnum = z.enum(['RECHARGE', 'TRANSECTION']);
export type ActivityEnum = z.infer<typeof activityEnum>;

export const billingFilter = rechargeFilter.omit({ status: true }).extend({
    shopId: z.uuid()
});

export type BillingFilter = z.infer<typeof billingFilter>;


export const rechargeAndTransectionFilter = billingFilter.omit({ shopId: true, identifier: true }).extend({
    cardNo,
    activity: activityEnum
});

export type RechargeAndTransectionFilter = z.infer<typeof rechargeAndTransectionFilter>;