/*
  Warnings:

  - Added the required column `commissionAmount` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `commissionId` to the `Order` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."CommissionType" AS ENUM ('FIXED', 'PERCENTAGE');

-- AlterTable
ALTER TABLE "public"."Order" ADD COLUMN     "commissionAmount" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "commissionId" TEXT NOT NULL,
ADD COLUMN     "price" DECIMAL(10,2) NOT NULL;

-- CreateTable
CREATE TABLE "public"."ProductCommission" (
    "id" TEXT NOT NULL,
    "type" "public"."CommissionType" NOT NULL,
    "value" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "ProductCommission_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_commissionId_fkey" FOREIGN KEY ("commissionId") REFERENCES "public"."ProductCommission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
