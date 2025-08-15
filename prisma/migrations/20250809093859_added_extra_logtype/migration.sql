-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "public"."LogType" ADD VALUE 'REJECT';
ALTER TYPE "public"."LogType" ADD VALUE 'RECHARGE';
ALTER TYPE "public"."LogType" ADD VALUE 'TRANSACTION';
ALTER TYPE "public"."LogType" ADD VALUE 'PAYMENT';
ALTER TYPE "public"."LogType" ADD VALUE 'EXPIRE';
ALTER TYPE "public"."LogType" ADD VALUE 'REFUND';
ALTER TYPE "public"."LogType" ADD VALUE 'VERIFY';
ALTER TYPE "public"."LogType" ADD VALUE 'PASSWORD_RESET';
ALTER TYPE "public"."LogType" ADD VALUE 'STATUS_CHANGE';
ALTER TYPE "public"."LogType" ADD VALUE 'LOGOUT';
