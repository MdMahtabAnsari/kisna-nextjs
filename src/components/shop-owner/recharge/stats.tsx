"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { Wallet, CreditCard, History,Calendar } from "lucide-react";
import { useEffect, useState } from "react";
import {getAverageRechargeAmount, getRechargeCount, getTotalPoints, getTotalRechargeAmount } from "@/lib/api/shop-owner/recharge";



export const Stats = () => {
    const [totalAmount, setTotalAmount] = useState<string | null>(null);
    const [totalPoints, setTotalPoints] = useState<string | null>(null);
    const [averageAmount, setAverageAmount] = useState<string | null>(null);
    const [totalPayments, setTotalPayments] = useState<number | null>(null);
    const fetData = async () => {
        const [amount, points, average, payments] = await Promise.all([
            getTotalRechargeAmount(),
            getTotalPoints(),
            getAverageRechargeAmount(),
            getRechargeCount()
        ]);
        if (amount.status === "success") {
            setTotalAmount(amount.data.totalAmount);
        }
        if (points.status === "success") {
            setTotalPoints(points.data.totalPoints);
        }
        if (average.status === "success") {
            setAverageAmount(average.data.totalPayment);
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
                averageAmount ? (
                    <StatsCard
                        title="Average Recharge Amount"
                        value={averageAmount}
                        icon={Calendar}
                        iconColor="text-orange-600"
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    );
};