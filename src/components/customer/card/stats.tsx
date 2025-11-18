"use client";
import { StatsCardSkeleton,StatsCard } from "@/components/customer/card/stats-card";
import { IndianRupee,ShoppingCart } from "lucide-react";
import {api} from '@/trpc/react';

export function CustomerStats() {


    const {data:totalSpentData,isPending:totalSpentLoading,error:totalSpentError} = api.user.transaction.spentStatistics.useQuery();
    const {data:transectionData,isPending:transectionLoading,error:transectionError} = api.user.transaction.getTotalTransactionCount.useQuery();


    return (
        <>
        {
            !totalSpentLoading && !totalSpentError? <StatsCard title="Total Spent" value={totalSpentData.totalSpent} subtitle={`${totalSpentData.percentageChange}% from last month`} icon={<IndianRupee />} prefix="₹" /> : <StatsCardSkeleton />
        }
        {
            !transectionLoading && !transectionError? <StatsCard title="Transactions" value={transectionData.count} subtitle={`${transectionData.thisWeekCount} this week`} icon={<ShoppingCart />} prefix="" /> : <StatsCardSkeleton />
        }
        </>
    )
}

