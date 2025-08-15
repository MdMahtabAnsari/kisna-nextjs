import {z} from 'zod/v4';
import { cardFilter } from "@/lib/schema/card";

export const shopFilter = cardFilter.omit({status: true });
export type ShopFilter = z.infer<typeof shopFilter>;

export const shopStatusEnum = z.enum(['RUNNING', 'CLOSED'], {error:"Invalid shop status"});
export type ShopStatusEnum = z.infer<typeof shopStatusEnum>;
