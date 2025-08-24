"use client";
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AmountSelection } from "@/components/recharge/recharge-card/amount-selection";
import { Summary } from "@/components/recharge/recharge-card/summary";
import { Information } from "@/lib/schema/api-response/card";
import { useState } from "react";
import { Wallet, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { createRechargePayment, verifyRechargePayment } from "@/lib/api/recharge";
import { toast } from "sonner";
import { RazorpayResponse } from "@/components/providers/payment-provider";


type RechargeDetailsProps = {
    details: Information;
};


export const RechargeDetails: React.FC<RechargeDetailsProps> = ({
    details
}) => {
    const [rechargeAmount, setRechargeAmount] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    const onAmountChange = (amount: string) => {
        setRechargeAmount(amount);
    }

    const handleRecharge = async () => {
        setLoading(true);
        const response = await createRechargePayment({ cardNo: details.cardNumber, amount: parseFloat(rechargeAmount) });
        if (response.status === 'success') {
            const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
            if (!key) {
                toast.error("Razorpay key not configured");
                setLoading(false);
                return;
            }
            if (!window.Razorpay) {
                toast.error("Payment service not loaded. Please refresh the page.");
                setLoading(false);
                return;
            }
            const paymentObj = new window.Razorpay({
                key: key,
                order_id: response.data.id,
                ...response.data,
                handler: async (response: RazorpayResponse) => {
                    const verifyResponse = await verifyRechargePayment({
                        orderId: response.razorpay_order_id,
                        paymentId: response.razorpay_payment_id,
                        signature: response.razorpay_signature
                    });
                    if (verifyResponse.status === 'success') {
                        toast.success("Recharge successful");
                        setRechargeAmount("");
                         window.location.reload(); // <-- Reloads the page
                    } else {
                        toast.error(verifyResponse.message || "Failed to verify payment");
                    }
                    setLoading(false); // <-- Move here!
                }
            });
            paymentObj.open();
            // Remove setLoading(false) here
        } else {
            toast.error(response.message || "Failed to create recharge payment");
            setLoading(false);
        }
    }

    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Wallet className="h-5 w-5 mr-2" />
                    Recharge Details
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AmountSelection
                        rechargeAmount={rechargeAmount}
                        onAmountChange={onAmountChange}
                    />

                    {/* Summary */}
                    {rechargeAmount !== "" && parseFloat(rechargeAmount) > 0 && (
                        <div className="mt-4">
                            <Summary
                                rechargeAmount={rechargeAmount}
                                type={details.type}
                                currentPoints={details.points}
                            />
                        </div>
                    )}
                </div>

                <div className="flex justify-end mt-6">
                    <Button
                        onClick={handleRecharge}
                        disabled={
                            !rechargeAmount ||
                            parseFloat(rechargeAmount) <= 0 ||
                            loading ||
                            details.status !== "ACTIVE"
                        }
                        className="min-w-32"
                    >
                        {loading ? (
                            <div className="flex items-center">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Processing...
                            </div>
                        ) : (
                            <>
                                <Plus className="h-4 w-4 mr-2" />
                                Recharge Card
                            </>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>)
}

export const RechargeDetailsSkeleton: React.FC = () => (
    <Card className="mt-6">
        <CardHeader>
            <CardTitle className="flex items-center">
                <Wallet className="h-5 w-5 mr-2" />
                Recharge Details
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    {/* Skeleton for AmountSelection */}
                    <Skeleton className="h-10 w-full" />
                    {/* Skeleton for Summary */}
                    <Skeleton className="h-20 w-full" />
                </div>
            </div>
            <div className="flex justify-end mt-6">
                <Button disabled className="min-w-32">
                    <Skeleton className="h-4 w-4 mr-2" />
                    Processing...
                </Button>
            </div>
        </CardContent>
    </Card>
);