import {email, z} from 'zod/v4';
import { id } from './common';
import {createAddressSchema} from './address'


export const createSupplierSchema = z.object({
    name: z.string().min(3, "Supplier name is required").max(100, "Supplier name must be at most 100 characters").regex(/^[a-zA-Z0-9\s]+$/, "Supplier name can only contain letters, numbers, and spaces"),
    code: z.string().min(3, "Supplier code is required").max(50, "Supplier code must be at most 50 characters").regex(/^[a-zA-Z0-9]+$/, "Supplier code can only contain letters and numbers"),
    email: z.email(),
    phone: z.string().length(10, "Phone number must be exactly 10 digits").regex(/^\d+$/, "Phone number can only contain digits"),
    companyName: z.string().min(3, "Company name is required").max(100, "Company name must be at most 100 characters").regex(/^[a-zA-Z0-9\s]+$/, "Company name can only contain letters, numbers, and spaces"),
    address: createAddressSchema,
});
