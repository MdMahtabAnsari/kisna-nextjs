import {z} from "zod/v4";
import { id } from "./common";
import { CardType,CommissionType } from "@/generated/prisma";

// id           String         @id @default(uuid())
//   cardType     CardType
//   type         CommissionType
//   amount       Decimal        @db.Decimal(10, 2)
//   isActive     Boolean        @default(true)
//   createdAt    DateTime       @default(now())
//   updatedAt    DateTime       @updatedAt
//   transactions Transaction[]  @relation("CardDiscount")

export const createCardDiscount = z.object({
    cardType: z.enum(CardType),
    type: z.enum(CommissionType),
    amount: z.string().regex(/^\d+(\.\d{1,2})?$/, "Amount must be a valid decimal number with up to 2 decimal places"),
    isActive: z.boolean().default(true),
});

