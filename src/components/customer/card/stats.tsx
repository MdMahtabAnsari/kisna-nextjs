"use client";
import { StatsCardSkeleton,StatsCard } from "@/components/customer/card/stats-card";
import { getTotalSpentAmountPercentageChange,getTotalTransectionCount } from "@/lib/api/user/transection";
import { useState,useEffect } from "react";
import { toast } from "sonner";
import { IndianRupee,ShoppingCart } from "lucide-react";

export function CustomerStats() {
    const [totalSpent, setTotalSpent] = useState<{totalRevenue:number,percentageChange:number}|null>(null);
    const [transectionCount, setTransectionCount] = useState<{totalTransections:number,thisWeekTransection:number}|null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const [spentData, transectionData] = await Promise.all([
                getTotalSpentAmountPercentageChange(),
                getTotalTransectionCount()
            ]);
            if(spentData.status==="success"){
                setTotalSpent(spentData.data);
            }
            else{
                toast.error(spentData.message);
            }

            if(transectionData.status==="success"){
                setTransectionCount(transectionData.data);
            }
            else{
                toast.error(transectionData.message);
            }
        };
        fetchData();
    }, []);

    return (
        <>
        {
            totalSpent? <StatsCard title="Total Spent" value={totalSpent.totalRevenue} subtitle={`${totalSpent.percentageChange}% from last month`} icon={<IndianRupee />} prefix="₹" /> : <StatsCardSkeleton />
        }
        {
            transectionCount? <StatsCard title="Transactions" value={transectionCount.totalTransections} subtitle={`${transectionCount.thisWeekTransection} this week`} icon={<ShoppingCart />} prefix="" /> : <StatsCardSkeleton />
        }
        </>
    )
}

