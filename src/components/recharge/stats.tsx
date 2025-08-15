"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { Wallet, CreditCard, History, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { getPaymentSuccessRate, getRechargeCount, getTotalPoints, getTotalRechargeAmount } from "@/lib/api/recharge";



export const Stats = () => {
    const [totalAmount, setTotalAmount] = useState<string | null>(null);
    const [totalPoints, setTotalPoints] = useState<string | null>(null);
    const [successRate, setSuccessRate] = useState<string | null>(null);
    const [totalPayments, setTotalPayments] = useState<number | null>(null);
    const fetData = async () => {
        const [amount, points, rate, payments] = await Promise.all([
            getTotalRechargeAmount(),
            getTotalPoints(),
            getPaymentSuccessRate(),
            getRechargeCount()
        ]);
        if (amount.status === "success") {
            setTotalAmount(amount.data.totalAmount);
        }
        if (points.status === "success") {
            setTotalPoints(points.data.totalPoints);
        }
        if (rate.status === "success") {
            setSuccessRate(rate.data.successRate);
        }
        if (payments.status === "success") {
            setTotalPayments(payments.data.totalPayments);
        }
    }

    useEffect(() => {
        fetData();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                totalAmount ? (
                    <StatsCard
                        title="Total Recharge Amount"
                        value={totalAmount}
                        icon={Wallet}
                        iconColor="text-blue-600"
                        prefix="₹"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalPoints ? (
                    <StatsCard
                        title="Total Points Added"
                        value={totalPoints}
                        icon={CreditCard}
                        iconColor="text-green-600"
                        suffix=" pts"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalPayments ? (
                    <StatsCard
                        title="Total Payments"
                        value={totalPayments}
                        icon={History}
                        iconColor="text-purple-600"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                successRate ? (
                    <StatsCard
                        title="Success Rate"
                        value={successRate}
                        icon={TrendingUp}
                        iconColor="text-orange-600"
                        suffix="%"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    );
};