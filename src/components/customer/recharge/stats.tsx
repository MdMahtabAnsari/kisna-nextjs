"use client";
import { StatsCardSkeleton, StatsCard } from "@/components/customer/card/stats-card";
import { Wallet, Calendar, TrendingUp, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { getAverageRechargeAmount, getRechargeCount, getLastRecharge, getTotalRechargeAmount } from "@/lib/api/user/recharge";
export const Stats = () => {
    const [totalAmount, setTotalAmount] = useState<string | null>(null);
    const [totalRechages, setTotalRecharges] = useState<number | null>(null);
    const [avgRecharges, setAvgRecharges] = useState<string | null>(null);
    const [lastRecharge, setLastRecharge] = useState<Date | null>(null);
    const fetData = async () => {
        const [amount, average, last, rechargeCount] = await Promise.all([
            getTotalRechargeAmount(),
            getAverageRechargeAmount(),
            getLastRecharge(),
            getRechargeCount()
        ]);
        if (amount.status === "success") {
            setTotalAmount(amount.data.totalAmount);
        }
        if (average.status === "success") {
            setAvgRecharges(average.data.totalAmount);
        }
        if (last.status === "success") {
            setLastRecharge(last.data.lastRecharge.createdAt);
        }
        if (rechargeCount.status === "success") {
            setTotalRecharges(rechargeCount.data.totalPayments);
        }
    }

    useEffect(() => {
        fetData();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                totalRechages!=null ? (
                    <StatsCard
                        title="Total Recharges"
                        value={totalRechages}
                        icon={<RefreshCcw />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalAmount!=null ? (
                    <StatsCard
                        title="Total Amount"
                        value={totalAmount}
                        icon={<Wallet />}
                        prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                avgRecharges!=null ? (
                    <StatsCard
                        title="Average Recharge"
                        value={avgRecharges}
                        icon={<TrendingUp />}
                    />
                ) : <StatsCardSkeleton />
            }

            <StatsCard
                title="Last Recharge"
                value={lastRecharge ? new Date(lastRecharge).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                            formatMatcher: 'best fit'
                        }) : 'N/A'}
                icon={<Calendar />}
            />

        </div>
    );
};