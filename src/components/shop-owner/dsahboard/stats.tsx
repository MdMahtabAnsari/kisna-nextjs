"use client";
import { useEffect } from 'react'
import { StatsCard, StatsCardSkeleton } from '@/components/shop-owner/stats-card';
import { ShopStatusEnum } from '@/lib/schema/shop';
import {
    ShoppingCart,
    CreditCard,
    TrendingUp,
    BarChart3,
} from 'lucide-react'
import {api} from '@/trpc/react';
interface Props{
    statusOnChange?: (status: ShopStatusEnum) => void;
}
export function Stats({ statusOnChange }: Props) {
    const { data:rechargeData,isPending:rechargePending,error:rechargeError}=api.shopOwner.recharge.getTodayRechargeAmount.useQuery();
    const { data:transactionsData,isPending:transactionsPending,error:transactionsError}=api.shopOwner.transaction.getTodayTransactionCount.useQuery();
    const { data:statusData,isPending:statusPending,error:statusError}=api.shopOwner.shop.getShopStatus.useQuery();
    const { data:activeCardsData,isPending:activeCardsPending,error:activeCardsError}=api.shopOwner.card.getFilteredCardsCount.useQuery({status:'ACTIVE'});


    useEffect(() => {
        if(statusData && statusOnChange){
            statusOnChange(statusData.status);
        }
    }, [statusData, statusOnChange]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {
                !rechargePending && !rechargeError  ? <StatsCard title="Today's Recharge" value={rechargeData.totalAmount} icon={TrendingUp} borderColor='border-l-green-500' iconColor='text-green-500' description=' Amount recharged today' /> : <StatsCardSkeleton />
            }
            {
                !transactionsPending && !transactionsError  ? <StatsCard title="Today's Transactions" value={transactionsData.totalTransactions} icon={ShoppingCart} borderColor='border-l-blue-500' iconColor='text-blue-500' description='Transactions processed today' /> : <StatsCardSkeleton />
            }

            {
                !activeCardsPending && !activeCardsError  ? <StatsCard title="Cards Under Shop" value={activeCardsData.totalCards} icon={CreditCard} borderColor='border-l-yellow-500' iconColor='text-yellow-500' description='Active customer cards' /> : <StatsCardSkeleton />
            }
            {
                !statusPending && !statusError  ? <StatsCard title="Shop Status" value={statusData.status === "RUNNING" ? "Open" : "Closed"} icon={BarChart3} borderColor='border-l-red-500' iconColor='text-red-500' description='Current operation status' /> : <StatsCardSkeleton />
            }
        </div>
    )
}
