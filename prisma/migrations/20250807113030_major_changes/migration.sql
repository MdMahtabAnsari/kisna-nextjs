/*
  Warnings:

  - Added the required column `address` to the `Shop` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `Shop` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone` to the `Shop` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."CardType" AS ENUM ('STANDARD', 'PREMIUM', 'VIP');

-- CreateEnum
CREATE TYPE "public"."TransactionStatus" AS ENUM ('PENDING', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED');

-- AlterTable
ALTER TABLE "public"."Card" ADD COLUMN     "notes" TEXT,
ADD COLUMN     "type" "public"."CardType" NOT NULL DEFAULT 'STANDARD';

-- AlterTable
ALTER TABLE "public"."Shop" ADD COLUMN     "address" TEXT NOT NULL,
ADD COLUMN     "categoryId" TEXT,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "phone" TEXT NOT NULL,
ADD COLUMN     "photo" TEXT;

-- AlterTable
ALTER TABLE "public"."Transaction" ADD COLUMN     "status" "public"."TransactionStatus" NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "address" TEXT;

-- CreateTable
CREATE TABLE "public"."ShopBussinessDetail" (
    "id" TEXT NOT NULL,
    "shopId" TEXT NOT NULL,
    "gstNumber" TEXT,
    "licenseNumber" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ShopBussinessDetail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ShopWorkingDay" (
    "id" TEXT NOT NULL,
    "shopId" TEXT NOT NULL,
    "workingDayId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ShopWorkingDay_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."WorkingDay" (
    "id" TEXT NOT NULL,
    "day" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkingDay_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ShopWorkingHour" (
    "id" TEXT NOT NULL,
    "shopId" TEXT NOT NULL,
    "openTime" TIMESTAMP(3) NOT NULL,
    "closeTime" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ShopWorkingHour_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ShopCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ShopCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."RechargeExchangeRate" (
    "id" TEXT NOT NULL,
    "cardType" "public"."CardType" NOT NULL,
    "points" DECIMAL(10,2) NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RechargeExchangeRate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ShopBussinessDetail_shopId_key" ON "public"."ShopBussinessDetail"("shopId");

-- CreateIndex
CREATE UNIQUE INDEX "ShopBussinessDetail_gstNumber_key" ON "public"."ShopBussinessDetail"("gstNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ShopBussinessDetail_licenseNumber_key" ON "public"."ShopBussinessDetail"("licenseNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ShopWorkingDay_shopId_workingDayId_key" ON "public"."ShopWorkingDay"("shopId", "workingDayId");

-- CreateIndex
CREATE UNIQUE INDEX "WorkingDay_day_key" ON "public"."WorkingDay"("day");

-- CreateIndex
CREATE UNIQUE INDEX "ShopCategory_name_key" ON "public"."ShopCategory"("name");

-- CreateIndex
CREATE UNIQUE INDEX "RechargeExchangeRate_cardType_key" ON "public"."RechargeExchangeRate"("cardType");

-- AddForeignKey
ALTER TABLE "public"."Shop" ADD CONSTRAINT "Shop_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."ShopCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ShopBussinessDetail" ADD CONSTRAINT "ShopBussinessDetail_shopId_fkey" FOREIGN KEY ("shopId") REFERENCES "public"."Shop"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ShopWorkingDay" ADD CONSTRAINT "ShopWorkingDay_shopId_fkey" FOREIGN KEY ("shopId") REFERENCES "public"."Shop"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ShopWorkingDay" ADD CONSTRAINT "ShopWorkingDay_workingDayId_fkey" FOREIGN KEY ("workingDayId") REFERENCES "public"."WorkingDay"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ShopWorkingHour" ADD CONSTRAINT "ShopWorkingHour_shopId_fkey" FOREIGN KEY ("shopId") REFERENCES "public"."Shop"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
