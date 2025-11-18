/*
  Warnings:

  - You are about to drop the `PaymentDetails` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PaymentMedia` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."PaymentDetails" DROP CONSTRAINT "PaymentDetails_bankAccountId_fkey";

-- DropForeignKey
ALTER TABLE "public"."PaymentDetails" DROP CONSTRAINT "PaymentDetails_orderId_fkey";

-- DropForeignKey
ALTER TABLE "public"."PaymentMedia" DROP CONSTRAINT "PaymentMedia_paymentDetailsId_fkey";

-- DropTable
DROP TABLE "public"."PaymentDetails";

-- DropTable
DROP TABLE "public"."PaymentMedia";

-- CreateTable
CREATE TABLE "public"."OrderPaymentDetails" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "bankAccountId" TEXT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "amount" DECIMAL(10,2) NOT NULL,
    "status" "public"."PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderPaymentDetails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."OrderPaymentMedia" (
    "id" TEXT NOT NULL,
    "paymentDetailsId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "type" "public"."MediaType" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrderPaymentMedia_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "OrderPaymentDetails_transactionId_key" ON "public"."OrderPaymentDetails"("transactionId");

-- CreateIndex
CREATE UNIQUE INDEX "OrderPaymentMedia_paymentDetailsId_url_key" ON "public"."OrderPaymentMedia"("paymentDetailsId", "url");

-- AddForeignKey
ALTER TABLE "public"."OrderPaymentDetails" ADD CONSTRAINT "OrderPaymentDetails_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "public"."Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."OrderPaymentDetails" ADD CONSTRAINT "OrderPaymentDetails_bankAccountId_fkey" FOREIGN KEY ("bankAccountId") REFERENCES "public"."BankAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."OrderPaymentMedia" ADD CONSTRAINT "OrderPaymentMedia_paymentDetailsId_fkey" FOREIGN KEY ("paymentDetailsId") REFERENCES "public"."OrderPaymentDetails"("id") ON DELETE CASCADE ON UPDATE CASCADE;
