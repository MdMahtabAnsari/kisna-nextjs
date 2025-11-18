"use client";
import { StatsCardSkeleton, StatsCard } from "@/components/customer/card/stats-card";
import { Wallet, Calendar, TrendingUp, RefreshCcw } from "lucide-react";
import {api} from '@/trpc/react';
export const Stats = () => {
    const {data:totalAmountData,isPending:totalAmountLoading,error:totalAmountError} = api.user.recharge.getTotalRechargeAmount.useQuery();
    const {data:totalRechargeData,isPending:totalRechargeLoading,error:totalRechargeError} = api.user.recharge.getRechargeCount.useQuery();
    const {data:avgRechargeData,isPending:avgRechargeLoading,error:avgRechargeError} = api.user.recharge.getAverageRechargeAmount.useQuery();
    const {data:lastRechargeData,isPending:lastRechargeLoading,error:lastRechargeError} = api.user.recharge.getLastRecharge.useQuery();

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                !totalRechargeLoading && !totalRechargeError ? (
                    <StatsCard
                        title="Total Recharges"
                        value={totalRechargeData.count}
                        icon={<RefreshCcw />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalAmountLoading && !totalAmountError ? (
                    <StatsCard
                        title="Total Amount"
                        value={totalAmountData.totalAmount}
                        icon={<Wallet />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !avgRechargeLoading && !avgRechargeError ? (
                    <StatsCard
                        title="Average Recharge"
                        value={avgRechargeData.totalAmount}
                        icon={<TrendingUp />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !avgRechargeLoading && !avgRechargeError ? (
                    <StatsCard
                        title="Average Recharge"
                        value={avgRechargeData.totalAmount}
                        icon={<TrendingUp />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !lastRechargeLoading && !lastRechargeError ? (
                    <StatsCard
                        title="Last Recharge"
                        value={lastRechargeData.lastRecharge.createdAt.toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                            formatMatcher: 'best fit',
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                            hour12:true
                        })}
                        icon={<Calendar />}
                    />
                ) : <StatsCardSkeleton />
            }

        </div>
    );
};