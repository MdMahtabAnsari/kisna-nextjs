import {z} from 'zod/v4';
import { ProductMedia, PickupAddress,User,NegotiationStatus } from '../../../../../generated/prisma';
import { Decimal } from '@prisma/client/runtime/library';
import { paginationSchema } from '../../page';

export const productSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    userId: z.uuid(),
    description: z.string(),
    quantity: z.number(),
    price: z.custom<Decimal>((val) => val instanceof Decimal),
    createdAt: z.date(),
    updatedAt: z.date(),
    pickupAddressId: z.string(),
    isDeleted: z.boolean(),
    isActive: z.boolean(),
});

export const productWithMediaAndPickupAddressSchema = productSchema.extend({
    media: z.array(z.custom<ProductMedia>()),
    pickupAddress: z.custom<PickupAddress>(),
});

export type ProductWithMediaAndPickupAddress = z.infer<typeof productWithMediaAndPickupAddressSchema>;

export const productWithPaginationSchema = z.object({
    products: z.array(productWithMediaAndPickupAddressSchema),
    pagination: paginationSchema,
});

export type ProductWithPagination = z.infer<typeof productWithPaginationSchema>;


export const negotiationSchema = z.object({
    id: z.uuid(),
    userId: z.uuid(),
    productId: z.uuid(),
    proposedPrice: z.custom<Decimal>((val) => val instanceof Decimal),
    quantity: z.number(),
    status: z.enum(NegotiationStatus),
    isUsed: z.boolean(),
    usedAt: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const negotiationWithUserSchema = negotiationSchema.extend({
    user: z.custom<User>()
});

export type NegotiationWithUser = z.infer<typeof negotiationWithUserSchema>;

export const negotiationWithUserAndPaginationSchema = z.object({
    negotiations: z.array(negotiationWithUserSchema),
    pagination: paginationSchema,
});

export type NegotiationWithUserAndPagination = z.infer<typeof negotiationWithUserAndPaginationSchema>;

export const productWithMediaAndPickupAddressSchemaAndNegotiation = productWithMediaAndPickupAddressSchema.extend({
    negotiation: z.array(negotiationWithUserSchema)
});

export type ProductWithMediaAndPickupAddressAndNegotiation = z.infer<typeof productWithMediaAndPickupAddressSchemaAndNegotiation>;
