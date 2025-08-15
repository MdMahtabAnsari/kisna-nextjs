import {z} from 'zod/v4';
import { rechargeFilter } from '@/lib/schema/recharge';

export const transectionFilter = rechargeFilter.extend({
    shopId:z.uuid().optional(),
})

export type TransectionFilter = z.infer<typeof transectionFilter>;