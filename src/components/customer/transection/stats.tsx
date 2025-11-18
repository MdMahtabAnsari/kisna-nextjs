"use client";
import { StatsCardSkeleton, StatsCard } from "@/components/customer/card/stats-card";
import { CreditCard, MoveUpRight, MoveDownLeft, TrendingUp } from "lucide-react";
import { api } from '@/trpc/react';
export function Stats() {

    const {data:avgAmountData,isPending:avgAmountLoading,error:avgAmountError} = api.user.transaction.averageTransactionAmount.useQuery();
    const {data:transectionCountData,isPending:transectionCountLoading,error:transectionCountError} = api.user.transaction.getTotalTransactionCount.useQuery();
    const {data:rechargeAmountData,isPending:rechargeAmountLoading,error:rechargeAmountError} = api.user.recharge.getTotalRechargeAmount.useQuery();
    const {data:totalSpentData,isPending:totalSpentLoading,error:totalSpentError} = api.user.transaction.spentStatistics.useQuery();



    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                !transectionCountLoading && !transectionCountError ? (
                    <StatsCard
                        title="Total Transaction"
                        value={transectionCountData.count}
                        icon={<CreditCard />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalSpentLoading && !totalSpentError ? (
                    <StatsCard
                        title="Total Spent"
                        value={totalSpentData.totalSpent}
                        icon={<MoveUpRight />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !rechargeAmountLoading && !rechargeAmountError ? (
                    <StatsCard
                        title="Total Recharged"
                        value={rechargeAmountData.totalAmount}
                        icon={<MoveDownLeft />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
            {
                !avgAmountLoading && !avgAmountError ? (
                    <StatsCard
                        title="Average Transaction"
                        value={avgAmountData.totalAmount.toFixed(2)}
                        icon={<TrendingUp />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}