import {z} from "zod/v4";
import { orderStatus } from "@/lib/schema/orders";
import { productMedia } from "@/lib/schema/product";

export const createStatus = z.object({
    orderId:z.uuid(),
    name: orderStatus,
    media: z.array(productMedia).max(5, "A maximum of 5 media items are allowed").optional(),
    description: z.string().max(2000, "Description must be at most 2000 characters").optional(),
});

export type CreateStatus = z.infer<typeof createStatus>;