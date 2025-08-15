-- DropForeignKey
ALTER TABLE "public"."Card" DROP CONSTRAINT "Card_approvedById_fkey";

-- AlterTable
ALTER TABLE "public"."Card" ALTER COLUMN "approvedById" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Card" ADD CONSTRAINT "Card_approvedById_fkey" FOREIGN KEY ("approvedById") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
