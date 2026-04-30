import {z} from 'zod/v4';
import { createAddressSchema } from './address';
import { id } from './common';


export const createWarehouseSchema = z.object({
    name: z.string().min(3, "Warehouse name is required").max(100, "Warehouse name must be at most 100 characters").regex(/^[a-zA-Z0-9\s]+$/, "Warehouse name can only contain letters, numbers, and spaces"),
    code: z.string().min(3, "Warehouse code is required").max(50, "Warehouse code must be at most 50 characters").regex(/^[a-zA-Z0-9]+$/, "Warehouse code can only contain letters and numbers"),
    email: z.email(),
    phone: z.string().length(10, "Phone number must be exactly 10 digits").regex(/^\d+$/, "Phone number can only contain digits"),
    address: createAddressSchema,
    managedById:id
});