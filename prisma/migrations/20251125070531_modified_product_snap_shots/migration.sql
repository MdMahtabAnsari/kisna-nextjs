/*
  Warnings:

  - You are about to drop the column `productId` on the `PickupAddressSnapshot` table. All the data in the column will be lost.
  - Added the required column `pickupAddressId` to the `ProductSnapshot` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "PickupAddressSnapshot" DROP CONSTRAINT "PickupAddressSnapshot_productId_fkey";

-- DropIndex
DROP INDEX "PickupAddressSnapshot_productId_key";

-- AlterTable
ALTER TABLE "PickupAddressSnapshot" DROP COLUMN "productId";

-- AlterTable
ALTER TABLE "ProductSnapshot" ADD COLUMN     "pickupAddressId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "ProductSnapshot" ADD CONSTRAINT "ProductSnapshot_pickupAddressId_fkey" FOREIGN KEY ("pickupAddressId") REFERENCES "PickupAddressSnapshot"("id") ON DELETE CASCADE ON UPDATE CASCADE;
