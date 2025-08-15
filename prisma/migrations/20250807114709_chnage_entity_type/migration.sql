-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "public"."EntityType" ADD VALUE 'VERIFICATION_TOKEN';
ALTER TYPE "public"."EntityType" ADD VALUE 'SHOP_CATEGORY';
ALTER TYPE "public"."EntityType" ADD VALUE 'SHOP_WORKING_DAY';
ALTER TYPE "public"."EntityType" ADD VALUE 'SHOP_WORKING_HOUR';
ALTER TYPE "public"."EntityType" ADD VALUE 'SHOP_BUSINESS_DETAIL';
ALTER TYPE "public"."EntityType" ADD VALUE 'RECHARGE_EXCHANGE_RATE';
ALTER TYPE "public"."EntityType" ADD VALUE 'WORKING_DAY';
