"use client";
import { IndianRupee, ShoppingCart, Store, BarChart3, TrendingUp, Users,TrendingDown } from "lucide-react";
import { StatsCard, StatsCardSkeleton } from "@/components/billing/stats-card";
import {api} from '@/trpc/react';

export function Stats() {
    const {data:revenueData,isPending:revenueIsPending,error:revenueError} = api.admin.transaction.getRevenueAmountStatistics.useQuery();
    const{data:avgTransactionData,isPending:avgTransactionIsPending,error:avgTransactionError}=api.admin.transaction.getAverageTransactionAmountStatistics.useQuery();
    const{data:transactionCountData,isPending:transactionCountIsPending,error:transactionCountError}=api.admin.transaction.getTransactionCountStatistics.useQuery();
    const {data:activeShopsData,isPending:activeShopsIsPending,error:activeShopsError}=api.admin.shop.getRunningShopCount.useQuery();


    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {
            !revenueIsPending && !revenueError? (<StatsCard
                title="Total Revenue"
                value={revenueData.totalRevenue.toFixed(2)}
                icon={IndianRupee}
                iconColor="text-green-600"
                prefix="₹"
                formatValue={true}
                change={{
                    value: `${revenueData.todayPercentageChange}%`,
                    icon: revenueData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-green-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)
            }

            {
            !transactionCountIsPending && !transactionCountError ? (<StatsCard
                title="Transactions"
                value={transactionCountData.totalTransactions}
                icon={ShoppingCart}
                iconColor="text-blue-600"
                change={{
                    value: `${transactionCountData.todayPercentageChange}%`,
                    icon: transactionCountData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-blue-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)}

            {
            !activeShopsIsPending &&  !activeShopsError ? (<StatsCard
                title="Active Shops"
                value={activeShopsData.count}
                icon={Store}
                iconColor="text-purple-600"
                change={{
                    value: "All shops operational",
                    icon: Users,
                    color: "text-purple-600",
                    label: ""
                }}
            />) : (<StatsCardSkeleton />)}

            {
            !avgTransactionIsPending && !avgTransactionError ? (<StatsCard
                title="Avg Transaction"
                value={avgTransactionData.totalAmount.toFixed(2)}
                icon={BarChart3}
                iconColor="text-orange-600"
                prefix="₹"
                change={{
                    value: `${avgTransactionData.todayPercentageChange}%`,
                    icon: avgTransactionData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                    color: "text-orange-600",
                    label: "from yesterday"
                }}
            />) : (<StatsCardSkeleton />)}

        </div>
    )
}