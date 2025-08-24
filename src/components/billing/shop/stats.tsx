"use client";
import { useState, useEffect, useCallback } from "react";
import { getTodayAvgPercentageChangeWithShopId, getTodayRevenuePercentageChangeWithShopId, getTodayTransectionCountPercentageChangeWithShopId } from "@/lib/api/transection";
import { getUniqueUsersCountWithShopId } from "@/lib/api/transection";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { StatsCard as PercentageStats, StatsCardSkeleton as PercentageStatsCardSkeleton } from "@/components/billing/stats-card";
import { TransectionCountTodayPercentageChangeSchema, AvgTransectionAmountPercentageChange, TransectionPercentageChangeSchema } from "@/lib/schema/api-response/transection";
import { toast } from "sonner";
import { TrendingDown, TrendingUp, IndianRupee, ShoppingCart, User } from "lucide-react";

export function Stats({ shopId }: { shopId: string }) {
    const [transactionCount, settransactionCount] = useState<TransectionCountTodayPercentageChangeSchema | null>(null);
    const [avgtransactionAmount, setAvgtransactionAmount] = useState<AvgTransectionAmountPercentageChange | null>(null);
    const [transactionPercentageChange, settransactionPercentageChange] = useState<TransectionPercentageChangeSchema | null>(null);
    const [uniqueUsersCount, setUniqueUsersCount] = useState<number | null>(null);

    const fetchData = useCallback(async () => {
        settransactionCount(null);
        setAvgtransactionAmount(null);
        settransactionPercentageChange(null);
        setUniqueUsersCount(null);
        const [avgtransaction, revenue, transactionCount, uniqueUsers] = await Promise.all([
            getTodayAvgPercentageChangeWithShopId(shopId),
            getTodayRevenuePercentageChangeWithShopId(shopId),
            getTodayTransectionCountPercentageChangeWithShopId(shopId),
            getUniqueUsersCountWithShopId(shopId)

        ])
        if (avgtransaction.status === 'success') {
            setAvgtransactionAmount(avgtransaction.data);
        }
        else {
            toast.error(avgtransaction.message || "Failed to fetch average transaction amount");
        }
        if (revenue.status === "success") {
            settransactionPercentageChange(revenue.data);
        }
        else {
            toast.error(revenue.message || "Failed to fetch transaction percentage change");
        }
        if (transactionCount.status === 'success') {
            settransactionCount(transactionCount.data);
        }
        else {
            toast.error(transactionCount.message || "Failed to fetch transaction count percentage change")
        }
        if (uniqueUsers.status === "success") {
            setUniqueUsersCount(uniqueUsers.data.totalUniqueUsers);
        }
        else {
            toast.error(uniqueUsers.message || "Failed to fetch unique users count");
        }
    }, [shopId])

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                transactionPercentageChange !== null ? (
                    <PercentageStats
                        title="Total Revenue"
                        value={transactionPercentageChange.totalRevenue}
                        icon={IndianRupee}
                        iconColor={transactionPercentageChange.totalRevenue > 0 ? "text-green-600" : "text-red-600"}
                        prefix="₹"
                        change={{
                            value: `${transactionPercentageChange.percentageChange}%`,
                            icon: transactionPercentageChange.percentageChange > 0 ? TrendingUp : TrendingDown,
                            color: transactionPercentageChange.percentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                transactionCount !== null ? (
                    <PercentageStats
                        title="Total transactions"
                        value={transactionCount.totalTransections}
                        icon={ShoppingCart}
                        iconColor={transactionCount.percentageChange > 0 ? "text-green-600" : "text-red-600"}
                        prefix="₹"
                        change={{
                            value: `${transactionCount.percentageChange}%`,
                            icon: transactionCount.percentageChange > 0 ? TrendingUp : TrendingDown,
                            color: transactionCount.percentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                avgtransactionAmount !== null ? (
                    <PercentageStats
                        title="Average Transaction"
                        value={avgtransactionAmount.totalAmount.toFixed(2)}
                        icon={IndianRupee}
                        iconColor={avgtransactionAmount.percentageChange > 0 ? "text-green-600" : "text-red-600"}
                        prefix="₹"
                        change={{
                            value: `${avgtransactionAmount.percentageChange}%`,
                            icon: avgtransactionAmount.percentageChange > 0 ? TrendingUp : TrendingDown,
                            color: avgtransactionAmount.percentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                uniqueUsersCount !== null ? (
                    <StatsCard
                        title="Unique Users"
                        value={uniqueUsersCount}
                        icon={User}
                        iconColor="text-blue-600"
                    />
                ) : (
                    <StatsCardSkeleton />
                )
            }
        </div>
    )
}