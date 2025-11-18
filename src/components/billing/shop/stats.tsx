"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { StatsCard as PercentageStats, StatsCardSkeleton as PercentageStatsCardSkeleton } from "@/components/billing/stats-card";
import { TrendingDown, TrendingUp, IndianRupee, ShoppingCart, User } from "lucide-react";
import {api} from '@/trpc/react';

export function Stats({ shopId }: { shopId: string }) {

    const {data:transactionCountData,isPending:transactionCountIsPending,error:transactionCountError} = api.admin.transaction.getTransactionCountStatisticsByShopId.useQuery(shopId,{
        enabled: !!shopId
    });

    const {data:avgtransactionData,isPending:avgtransactionIsPending,error:avgtransactionError} = api.admin.transaction.getAverageTransactionAmountStatisticsByShopId.useQuery(shopId,{
        enabled: !!shopId
    });
    const {data:transactionPercentageData,isPending:transactionPercentageIsPending,error:transactionPercentageError} = api.admin.transaction.getRevenueAmountStatisticsByShopId.useQuery(shopId,{
        enabled: !!shopId
    });
    const {data:uniqueUsersData,isPending:uniqueUsersIsPending,error:uniqueUsersError} = api.admin.transaction.getUniqueUserTransactionCountByShopId.useQuery(shopId,{
        enabled: !!shopId
    });

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                !transactionPercentageIsPending && !transactionPercentageError ? (
                    <PercentageStats
                        title="Total Revenue"
                        value={transactionPercentageData.totalRevenue.toFixed(2)}
                        icon={IndianRupee}
                        iconColor={transactionPercentageData.totalRevenue > 0 ? "text-green-600" : "text-red-600"}
                        prefix="₹"
                        change={{
                            value: `${transactionPercentageData.todayPercentageChange.toFixed(2)}%`,
                            icon: transactionPercentageData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                            color: transactionPercentageData.todayPercentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                !transactionCountIsPending && !transactionCountError ? (
                    <PercentageStats
                        title="Total transactions"
                        value={transactionCountData.totalTransactions.toFixed(2)}
                        icon={ShoppingCart}
                        iconColor={transactionCountData.todayPercentageChange > 0 ? "text-green-600" : "text-red-600"}
                        change={{
                            value: `${transactionCountData.todayPercentageChange.toFixed(2)}%`,
                            icon: transactionCountData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                            color: transactionCountData.todayPercentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                !avgtransactionIsPending && !avgtransactionError ? (
                    <PercentageStats
                        title="Average Transaction"
                        value={avgtransactionData.totalAmount.toFixed(2)}
                        icon={IndianRupee}
                        iconColor={avgtransactionData.todayPercentageChange > 0 ? "text-green-600" : "text-red-600"}
                        prefix="₹"
                        change={{
                            value: `${avgtransactionData.todayPercentageChange.toFixed(2)}%`,
                            icon: avgtransactionData.todayPercentageChange > 0 ? TrendingUp : TrendingDown,
                            color: avgtransactionData.todayPercentageChange > 0 ? "text-green-600" : "text-red-600",
                            label: "from yesterday"
                        }}
                    />
                ) : (
                    <PercentageStatsCardSkeleton />
                )
            }
            {
                !uniqueUsersIsPending && !uniqueUsersError? (
                    <StatsCard
                        title="Unique Users"
                        value={uniqueUsersData.totalUniqueUsers}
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