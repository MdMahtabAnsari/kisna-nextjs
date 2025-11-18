import {
    router,
    protectedProcedure,
} from "@/server/api/trpc";
import { cardTypeEnum } from "@/lib/schema/card";
import * as React from "react";
import { sendEmail } from "@/lib/mail";
import { render } from "@react-email/components";
import { RechargeEmail } from '../../../../../emails/recharge';
import { createHmac } from "crypto";
import { verifyPayment } from "@/lib/schema/recharge";


export const rechargeRouter = router({
    getExchangeRate: protectedProcedure
        .input(cardTypeEnum)
        .query(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            try {
                const rate = await prisma.rechargeExchangeRate.findFirst({
                    where: {
                        cardType: input
                    },
                    select: {
                        id: true,
                        points: true,
                        amount: true
                    }
                });
                if (!rate) {
                    throw new Error("No exchange rate found");
                }
                return rate;
            } catch (error) {
                console.error('Error fetching exchange rate:', error);
                throw error;
            }

        }),
    verifyPayment: protectedProcedure
        .input(verifyPayment)
        .mutation(async ({ input, ctx }) => {
            const prisma = ctx.prisma;
            const { orderId, paymentId, signature } = input;
            try {
                const secretKey = process.env.RAZORPAY_KEY_SECRET;
                if (!secretKey) throw new Error("Razorpay secret key not configured");

                // Step 1: Verify Razorpay signature
                const hmac = createHmac("sha256", secretKey);
                hmac.update(`${orderId}|${paymentId}`);
                const generatedSignature = hmac.digest("hex");
                if (generatedSignature !== signature) {
                    throw new Error("Invalid payment signature");
                }

                // Step 2: Perform all DB operations atomically
                const result = await prisma.$transaction(async (tx) => {
                    // Update payment status
                    const payment = await tx.payment.update({
                        where: { orderId },
                        data: {
                            status: "COMPLETED",
                            paymentId,
                        },
                    });

                    if (!payment) throw new Error("Payment not found");

                    // Fetch recharge linked to payment
                    const recharge = await tx.recharge.findUnique({
                        where: { id: payment.rechargeId },
                    });

                    if (!recharge) throw new Error("Recharge not found");

                    // Update card points
                    const updatedCard = await tx.card.update({
                        where: { id: recharge.cardId },
                        data: {
                            points: {
                                increment: recharge.points,
                            },
                        },
                        select: {
                            id: true,
                            points: true,
                            cardNumber: true,
                            user: {
                                select: {
                                    email: true,
                                    name: true,
                                },
                            },
                        },
                    });

                    return { payment, recharge, card: updatedCard };
                });

                // Step 3: Send email (outside transaction to avoid rollback delay)
                const { payment, recharge, card } = result;
                if (card) {
                    const html = await render(
                        React.createElement(RechargeEmail, {
                            name: card.user.name,
                            currentBalance: Number(card.points),
                            cardNo: card.cardNumber,
                            pointsAdded: Number(recharge.points),
                            rechargeAmount: Number(payment.amount),
                        })
                    );

                    await sendEmail({
                        to: card.user.email,
                        subject: "Recharge Successful - Points Added to Your Kisna-Card!",
                        html,
                    });
                }

                return result.payment;
            } catch (error) {
                console.error('Error verifying payment:', error);
                throw error;
            }
        })
});