/*
  Warnings:

  - Made the column `categoryId` on table `Shop` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."Shop" DROP CONSTRAINT "Shop_categoryId_fkey";

-- AlterTable
ALTER TABLE "public"."Shop" ALTER COLUMN "categoryId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Shop" ADD CONSTRAINT "Shop_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "public"."ShopCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
