/*
  Warnings:

  - You are about to drop the column `orderId` on the `ProductSnapshot` table. All the data in the column will be lost.
  - Added the required column `productSnapShotId` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ProductSnapshot" DROP CONSTRAINT "ProductSnapshot_orderId_fkey";

-- DropIndex
DROP INDEX "ProductSnapshot_orderId_key";

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "productSnapShotId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ProductSnapshot" DROP COLUMN "orderId";

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_productSnapShotId_fkey" FOREIGN KEY ("productSnapShotId") REFERENCES "ProductSnapshot"("id") ON DELETE CASCADE ON UPDATE CASCADE;
