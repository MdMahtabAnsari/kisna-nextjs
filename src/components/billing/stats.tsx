"use client";
import { useEffect, useState } from "react";
import { getTodayAvgPercentageChange, getTodayRevenuePercentageChange, getTodayTransactionCountPercentageChange } from "@/lib/api/transection";
import { getActiveShopCount } from "@/lib/api/shop";
import { IndianRupee, ShoppingCart, Store, BarChart3, TrendingUp, Users,TrendingDown } from "lucide-react";
import { StatsCard, StatsCardSkeleton } from "@/components/billing/stats-card";
import { TransectionCountTodayPercentageChangeSchema, AvgTransectionAmountPercentageChange, TransectionPercentageChangeSchema } from "@/lib/schema/api-response/transection";
import { toast } from 'sonner'
export function Stats() {
    const [transectionCount, setTransectionCount] = useState<TransectionCountTodayPercentageChangeSchema | null>(null);
    const [avgTransectionAmount, setAvgTransectionAmount] = useState<AvgTransectionAmountPercentageChange | null>(null);
    const [transectionPercentageChange, setTransectionPercentageChange] = useState<TransectionPercentageChangeSchema | null>(null);
    const [totalActiveShops, setTotalActiveShops] = useState<number | null>(null);

    const fetchData = async () => {
        const [transectionCountData, avgTransectionAmountData, transectionPercentageChangeData, totalActiveShopsData] = await Promise.all([
            getTodayTransactionCountPercentageChange(),
            getTodayAvgPercentageChange(),
            getTodayRevenuePercentageChange(),
            getActiveShopCount()
        ]);
        if (transectionCountData.status === "success") {
            setTransectionCount(transectionCountData.data);
        }
        else {
            toast.error(transectionCountData.message || "Failed to fetch transaction count");
        }
        if (avgTransectionAmountData.status === "success") {
            setAvgTransectionAmount(avgTransectionAmountData.data);
        }
        else {
            toast.error(avgTransectionAmountData.message || "Failed to fetch average transaction amount");
        }
        if (transectionPercentageChangeData.status === "success") {
            setTransectionPercentageChange(transectionPercentageChangeData.data);
        }
        else {
            toast.error(transectionPercentageChangeData.message || "Failed to fetch transaction percentage change");
        }
        if (totalActiveShopsData.status === "success") {
            setTotalActiveShops(totalActiveShopsData.data.totalActiveShops);
        }
        else {
            toast.error(totalActiveShopsData.message || "Failed to fetch total active shops");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {transectionPercentageChange !== null ? (<StatsCard
                title="Total Revenue"
                value={transectionPercentageChange.totalRevenue}
                icon={IndianRupee}
                iconColor="text-green-600"
                prefix="₹"
                formatValue={true}
                change={{
                    value: `${transectionPercentageChange.percentageChange.toFixed(2)}%`,
                    icon: transectionPercentageChange.percentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-green-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)
            }

            {transectionCount !== null ? (<StatsCard
                title="Transactions"
                value={transectionCount.totalTransections}
                icon={ShoppingCart}
                iconColor="text-blue-600"
                change={{
                    value: `${transectionCount.percentageChange.toFixed(2)}%`,
                    icon: transectionCount.percentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-blue-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)}

            {totalActiveShops !== null ? (<StatsCard
                title="Active Shops"
                value={totalActiveShops}
                icon={Store}
                iconColor="text-purple-600"
                change={{
                    value: "All shops operational",
                    icon: Users,
                    color: "text-purple-600",
                    label: ""
                }}
            />) : (<StatsCardSkeleton />)}

            {avgTransectionAmount !== null ? (<StatsCard
                title="Avg Transaction"
                value={avgTransectionAmount.totalAmount.toFixed(2)}
                icon={BarChart3}
                iconColor="text-orange-600"
                prefix="₹"
                change={{
                    value: `${avgTransectionAmount.percentageChange.toFixed(2)}%`,
                    icon: avgTransectionAmount.percentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-orange-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)}

        </div>
    )
}