"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { Wallet, CreditCard, History, Calendar } from "lucide-react";
import { api } from "@/trpc/react";


export const Stats = () => {
    const { data: totalAmountData, isPending: totalAmountLoading, error: totalAmountError } = api.shopOwner.recharge.getTotalRechargeAmount.useQuery();
    const { data: totalPointsData, isPending: totalPointsLoading, error: totalPointsError } = api.shopOwner.recharge.getTotalPoints.useQuery();
    const { data: averageAmountData, isPending: averageAmountLoading, error: averageAmountError } = api.shopOwner.recharge.getAverageRechargeAmount.useQuery();
    const { data: totalPaymentsData, isPending: totalPaymentsLoading, error: totalPaymentsError } = api.shopOwner.recharge.getTotalRechargeCount.useQuery();


    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                !totalAmountLoading && !totalAmountError ? (
                    <StatsCard
                        title="Total Recharge Amount"
                        value={totalAmountData.totalAmount}
                        icon={Wallet}
                        iconColor="text-blue-600"
                        prefix="₹"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalPointsLoading && !totalPointsError ? (
                    <StatsCard
                        title="Total Points Added"
                        value={totalPointsData.totalPoints}
                        icon={CreditCard}
                        iconColor="text-green-600"
                        suffix=" pts"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalPaymentsLoading && !totalPaymentsError ? (
                    <StatsCard
                        title="Total Payments"
                        value={totalPaymentsData.count}
                        icon={History}
                        iconColor="text-purple-600"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !averageAmountLoading && !averageAmountError ? (
                    <StatsCard
                        title="Average Recharge Amount"
                        value={averageAmountData.totalAmount.toFixed(2)}
                        icon={Calendar}
                        iconColor="text-orange-600"
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    );
};