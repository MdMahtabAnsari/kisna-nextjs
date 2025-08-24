"use client";
import { getTodayRechargeAmount } from '@/lib/api/shop-owner/recharge'
import { getTodayTransectionsCount } from '@/lib/api/shop-owner/transection'
import { getShopStatus } from '@/lib/api/shop-owner/shop'
import { getActiveCardCount } from '@/lib/api/shop-owner/card'
import { useEffect, useState,useCallback } from 'react'
import { StatsCard, StatsCardSkeleton } from '@/components/shop-owner/stats-card';
import { toast } from 'sonner'
import { ShopStatusEnum } from '@/lib/schema/shop';
import {
    ShoppingCart,
    CreditCard,
    TrendingUp,
    BarChart3,
} from 'lucide-react'
interface Props{
    statusOnChange?: (status: ShopStatusEnum) => void;
}
export function Stats({ statusOnChange }: Props) {
    const [rechargeAmount, setRechargeAmount] = useState<string | null>(null);
    const [transactionsCount, setTransactionsCount] = useState<number | null>(null);
    const [shopStatus, setShopStatus] = useState<ShopStatusEnum | null>(null);
    const [activeCardCount, setActiveCardCount] = useState<number | null>(null);

    const fetchData = useCallback(async () => {
        const [recharge, transactions, status, activeCards] = await Promise.all([
            getTodayRechargeAmount(),
            getTodayTransectionsCount(),
            getShopStatus(),
            getActiveCardCount()
        ]);

        if (recharge.status === 'success') {
            setRechargeAmount(recharge.data.totalAmount);
        }
        else {
            toast.error(recharge.message);
        }
        if (transactions.status === 'success') {
            setTransactionsCount(transactions.data.totalTransections);
        }
        else {
            toast.error(transactions.message);
        }
        if (status.status === 'success') {
            setShopStatus(status.data.status);
            if (statusOnChange) {
                statusOnChange(status.data.status);
            }
        }
        else {
            toast.error(status.message);
        }
        if (activeCards.status === 'success') {
            setActiveCardCount(activeCards.data.totalCards);
        }
        else {
            toast.error(activeCards.message);
        }
    }, [statusOnChange]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {
                rechargeAmount!==null ? <StatsCard title="Today's Recharge" value={rechargeAmount} icon={TrendingUp} borderColor='border-l-green-500' iconColor='text-green-500' description=' Amount recharged today' /> : <StatsCardSkeleton />
            }
            {
                transactionsCount!==null ? <StatsCard title="Today's Transactions" value={transactionsCount} icon={ShoppingCart} borderColor='border-l-blue-500' iconColor='text-blue-500' description='Transactions processed today' /> : <StatsCardSkeleton />
            }

            {
                activeCardCount!==null ? <StatsCard title="Cards Under Shop" value={activeCardCount} icon={CreditCard} borderColor='border-l-yellow-500' iconColor='text-yellow-500' description='Active customer cards' /> : <StatsCardSkeleton />
            }
            {
                shopStatus!==null ? <StatsCard title="Shop Status" value={shopStatus === "RUNNING" ? "Open" : "Closed"} icon={BarChart3} borderColor='border-l-red-500' iconColor='text-red-500' description='Current operation status' /> : <StatsCardSkeleton />
            }
        </div>
    )
}
