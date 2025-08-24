"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { getAverageTransactionAmount, getSalesAmount,getTotalTransectionsCount } from "@/lib/api/shop-owner/transection";
import { useEffect, useState } from "react";
import {  ShoppingCart, DollarSign, Calendar } from "lucide-react";

export function Stats() {
    const [avgAmount, setAvgAmount] = useState<string | null>(null);
    const [transectionCount, setTransectionCount] = useState<number | null>(null);
    const [salesAmount, setSalesAmount] = useState<string | null>(null);

    const fetchStats = async () => {
        const [totalAmount, totalTransections, totalActiveShops] = await Promise.all([
            getAverageTransactionAmount(),
            getTotalTransectionsCount(),
            getSalesAmount()
        ]);

        if (totalAmount.status === "success") {
            setAvgAmount(totalAmount.data.totalAmount);
        }
        if (totalTransections.status === "success") {
            setTransectionCount(totalTransections.data.totalTransections);
        }
        if (totalActiveShops.status === "success") {
            setSalesAmount(totalActiveShops.data.totalAmount);
        }
    }

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {
                transectionCount ? (
                    <StatsCard
                        title="Total Transaction"
                        value={transectionCount}
                        icon={ShoppingCart}
                        iconColor="text-blue-600"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                salesAmount !== null ? (
                    <StatsCard
                        title="Total Sales"
                        value={salesAmount}
                        icon={DollarSign}
                        iconColor="text-green-600"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                avgAmount !== null ? (
                    <StatsCard
                        title="Average Transaction"
                        value={avgAmount}
                        icon={Calendar}
                        iconColor="text-orange-600"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}