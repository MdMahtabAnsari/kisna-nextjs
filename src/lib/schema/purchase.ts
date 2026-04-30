import {z} from 'zod/v4';
import { id } from './common';


export const purchaseItem = z.object({
    productId: id,
    quantity: z.number().positive("Quantity must be a positive number"),
});

export const createPurchaseSchema = z.object({
    supplierId: id,
    warehouseId: id,
    items: z.array(purchaseItem).min(1, "At least one purchase item is required"),
});