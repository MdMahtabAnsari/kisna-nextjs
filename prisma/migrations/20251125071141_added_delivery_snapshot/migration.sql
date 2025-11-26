/*
  Warnings:

  - Added the required column `addressSnapShotId` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "addressSnapShotId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "DeliveryAddressSnapshot" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "alternatePhone" TEXT,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "zipCode" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeliveryAddressSnapshot_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_addressSnapShotId_fkey" FOREIGN KEY ("addressSnapShotId") REFERENCES "DeliveryAddressSnapshot"("id") ON DELETE CASCADE ON UPDATE CASCADE;
