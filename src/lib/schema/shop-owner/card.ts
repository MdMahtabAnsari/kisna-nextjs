import {z} from 'zod/v4'
import { createCardSchema } from "@/lib/schema/card";

export const createCardSchemaShopOwner = createCardSchema.omit({shopId:true});

export type CreateCardSchemaShopOwner = z.infer<typeof createCardSchemaShopOwner>;