-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "public"."LogType" ADD VALUE 'SCHEDULED_UPDATE';
ALTER TYPE "public"."LogType" ADD VALUE 'AUTO_EXPIRE';
ALTER TYPE "public"."LogType" ADD VALUE 'SCHEDULED_CLEANUP';
ALTER TYPE "public"."LogType" ADD VALUE 'SYSTEM_UPDATE';

-- DropForeignKey
ALTER TABLE "public"."Log" DROP CONSTRAINT "Log_performedById_fkey";

-- AlterTable
ALTER TABLE "public"."Log" ALTER COLUMN "performedById" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Log" ADD CONSTRAINT "Log_performedById_fkey" FOREIGN KEY ("performedById") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
