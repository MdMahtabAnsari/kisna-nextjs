import {z} from "zod/v4";
import { OrderStatus,ProductSnapshot} from "../../../../../generated/prisma";
import { Decimal } from "../../../../../generated/prisma/runtime/library";
import { paginationSchema } from "../../page";
import { productSchema } from "./product";


export const orderSchema = z.object({
    id:z.uuid(),
    userId:z.uuid(),
    quantity:z.number(),
    price:z.custom<Decimal>((val) => val instanceof Decimal),
    createdAt:z.date(),
    updatedAt:z.date(),
    productId:z.uuid(),
    commissionId:z.uuid(),
    commissionAmount:z.custom<Decimal>((val) => val instanceof Decimal),
    negotiationId:z.uuid().nullable(),
    addressId:z.uuid(),
    totalPrice:z.custom<Decimal>((val) => val instanceof Decimal),
});

export type Order = z.infer<typeof orderSchema>;

export const orderWithProductSchema = orderSchema.extend({
    product:productSchema
});

export type OrderWithProduct = z.infer<typeof orderWithProductSchema>;


export const orderWithStatusSchema = orderSchema.extend({
    statuses:z.array(z.custom<OrderStatus>())
});

export type OrderWithStatus = z.infer<typeof orderWithStatusSchema>;

export const orderWithStatusAndProductSchema = orderWithStatusSchema.extend({
    product:productSchema,
    productSnapshot:z.custom<ProductSnapshot>().optional()
});

export type OrderWithStatusAndProduct = z.infer<typeof orderWithStatusAndProductSchema>;

export const orderWithStatusAndProductAndPaginationSchema = z.object({
    orders:z.array(orderWithStatusAndProductSchema),
    pagination:paginationSchema
});