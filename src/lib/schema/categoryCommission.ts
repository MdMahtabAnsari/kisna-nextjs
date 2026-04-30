import {z} from "zod/v4";
import { id } from "./common";
import { CommissionType } from "@/generated/prisma";

export const createCategoryCommission = z.object({
    categoryId: id,
    type: z.enum(CommissionType),
    amount: z.string().regex(/^\d+(\.\d{1,2})?$/, "Amount must be a valid decimal number with up to 2 decimal places"),
    isActive: z.boolean().default(true),
});
