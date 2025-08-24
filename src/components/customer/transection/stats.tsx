"use client";
import { StatsCardSkeleton, StatsCard } from "@/components/customer/card/stats-card";
import { getAverageTransactionAmount, getTotalTransectionCount, getTotalSpentAmountPercentageChange } from "@/lib/api/user/transection";
import { getTotalRechargeAmount, } from "@/lib/api/user/recharge";
import { useEffect, useState } from "react";
import { CreditCard, MoveUpRight, MoveDownLeft, TrendingUp } from "lucide-react";

export function Stats() {
    const [avgAmount, setAvgAmount] = useState<number | null>(null);
    const [transectionCount, setTransectionCount] = useState<number | null>(null);
    const [rechargeAmount, setRechargeAmount] = useState<string | null>(null);
    const [totalSpent, setTotalSpent] = useState<number | null>(null);

    const fetchStats = async () => {
        const [avg, count, recharge, totalSpent] = await Promise.all([
            getAverageTransactionAmount(),
            getTotalTransectionCount(),
            getTotalRechargeAmount(),
            getTotalSpentAmountPercentageChange()
        ]);
        if (avg.status === "success") {
            setAvgAmount(avg.data.totalAmount);
        }
        if (count.status === "success") {
            setTransectionCount(count.data.totalTransections);
        }
        if (recharge.status === "success") {
            setRechargeAmount(recharge.data.totalAmount);
        }
        if (totalSpent.status === "success") {
            setTotalSpent(totalSpent.data.totalRevenue);
        }
    }

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                transectionCount ? (
                    <StatsCard
                        title="Total Transaction"
                        value={transectionCount}
                        icon={<CreditCard />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalSpent !== null ? (
                    <StatsCard
                        title="Total Spent"
                        value={totalSpent}
                        icon={<MoveUpRight />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                rechargeAmount !== null ? (
                    <StatsCard
                        title="Total Recharged"
                        value={rechargeAmount}
                        icon={<MoveDownLeft />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
            {
                avgAmount !== null ? (
                    <StatsCard
                        title="Average Transaction"
                        value={avgAmount.toFixed(2)}
                        icon={<TrendingUp />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}