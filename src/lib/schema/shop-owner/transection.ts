import {z} from 'zod/v4';
import { cardNo } from '@/lib/schema/card';


export const cartItemSchema = z.object({
    name: z.string(),
    price: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Price must be a valid number with up to two decimal places'),
    quantity: z.number().min(1)
});

export type CartItemType = z.infer<typeof cartItemSchema>;

export const createTransection = z.object({
    cart: z.array(cartItemSchema).min(1, 'Cart must contain at least one item'),
    cardNo: cardNo
});

export type CreateTransection = z.infer<typeof createTransection>;