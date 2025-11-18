"use client";
import { RechargeDetails, RechargeDetailsSkeleton } from "@/components/customer/recharge/create-recharge/recharge-detail";
import { CreditCard } from "lucide-react";
import { RewardCardWithLargeQR, RewardCardSkeleton } from '@/components/customer/card/card';
import {api} from '@/trpc/react'


export const Recharge = () => {


    const { data, isPending, error } = api.user.card.getCardInformation.useQuery();


    if (error) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">No Card Found</h2>
                    <p className="text-gray-600 mb-4">You don&apos;t have a card yet or it&apos;s not activated.</p>
                    <p className="text-sm text-gray-500">Please contact an admin to get your card activated.</p>
                </div>
            </div>
        )
    }

    return (
        <>
            {!isPending  ? <RewardCardWithLargeQR card={data.card} /> : <RewardCardSkeleton />}
            {!isPending  ? <RechargeDetails details={data.card} /> : <RechargeDetailsSkeleton />}
        </>
    );
};
