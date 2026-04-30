import {z} from 'zod/v4';
import { Content, isActive } from '@tiptap/react';
import { id } from './common';
import { MediaType,DimensionUnit,WeightUnit,UnitType } from '@/generated/prisma/client';

export const productMedia = z.object({
    url: z.url(),
    type:z.enum(MediaType),
});

export const productSupplier = z.object({
    supplierId: id,
    costPrice: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid cost price format"),
    salePrice: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid sale price format"),
    isActive: z.boolean(),
    
});

export const createDimension = z.object({
    length: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid length format"),
    width: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid width format"),
    height: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid height format"),
    weight: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid weight format"),
    dimensionUnit: z.enum(DimensionUnit),
    weightUnit: z.enum(WeightUnit),
});

export const createProductSchema = z.object({
    name: z.string().min(5, "Product name is required").max(500, "Product name must be at most 500 characters"),
    sku: z.string().min(3, "SKU is required").max(100, "SKU must be at most 100 characters"),
    description: z.custom<Content>(),
    unitType: z.enum(UnitType),
    unitValue: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid unit value format"),
    media: z.array(productMedia).min(1, "At least one media item is required").max(10, "A maximum of 10 media items are allowed"),
    dimension: createDimension,
    categoryId: id,
    brandId:id,
    manufacturerId:id,
    suppliers: z.array(productSupplier).min(1, "At least one supplier is required"),
    mrp: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid MRP format"),
});

export const createProductBackendSchema = createProductSchema.omit({description:true}).extend({
    description: z.string(),
});
