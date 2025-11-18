"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { Wallet, ShoppingCart, Store } from "lucide-react";
import { api } from '@/trpc/react';

export function Stats() {

    const { data: totalAmountData, isPending: totalAmountIsPending } = api.admin.transaction.getTransactionAmount.useQuery();
    const { data: transectionsData, isPending: transectionsIsPending } = api.admin.transaction.getTotalTransactionCount.useQuery();
    const { data: activeShopsData, isPending: activeShopsIsPending } = api.admin.shop.getRunningShopCount.useQuery();

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {
                !totalAmountIsPending ? (
                    <StatsCard
                        title="Total Transaction Value"
                        value={totalAmountData?.totalAmount || "0"}
                        icon={Wallet}
                        iconColor="text-blue-600"
                        prefix="₹"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !transectionsIsPending ? (
                    <StatsCard
                        title="Total Transactions"
                        value={transectionsData?.totalTransactions || "0"}
                        icon={ShoppingCart}
                        iconColor="text-purple-600"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !activeShopsIsPending ? (
                    <StatsCard
                        title="Active Shops"
                        value={activeShopsData?.count || "0"}
                        icon={Store}
                        iconColor="text-orange-600"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}
