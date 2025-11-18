"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import {  ShoppingCart, DollarSign, Calendar } from "lucide-react";
import {api} from "@/trpc/react";

export function Stats() {
    const {data:avgAmountData,isPending:avgAmountLoading,error:avgAmountError} = api.shopOwner.transaction.getAverageTransactionAmount.useQuery();
    const {data:transactionCountData,isPending:transactionCountLoading,error:transactionCountError} = api.shopOwner.transaction.getTotalTransactionAmount.useQuery();
    const {data:salesAmountData,isPending:salesAmountLoading,error:salesAmountError} = api.shopOwner.transaction.getSales.useQuery();


    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {
                !transactionCountLoading && !transactionCountError ? (
                    <StatsCard
                        title="Total Transaction"
                        value={transactionCountData.totalAmount}
                        icon={ShoppingCart}
                        iconColor="text-blue-600"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !salesAmountLoading && !salesAmountError ? (
                    <StatsCard
                        title="Total Sales"
                        value={salesAmountData.totalAmount}
                        icon={DollarSign}
                        iconColor="text-green-600"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !avgAmountLoading && !avgAmountError ? (
                    <StatsCard
                        title="Average Transaction"
                        value={avgAmountData.totalAmount.toFixed(2)}
                        icon={Calendar}
                        iconColor="text-orange-600"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}