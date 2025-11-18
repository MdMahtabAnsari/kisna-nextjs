"use client";
import { RewardCardWithLargeQR,RewardCardSkeleton } from "@/components/customer/card/card";
import {api} from '@/trpc/react';
export function CardDetails() {
    const {data,isPending,error} = api.user.card.getCardInformation.useQuery();

    if (error) {
        return null;
    }
    if (isPending) {
        return <RewardCardSkeleton />;
    }

    return (
        <RewardCardWithLargeQR card={data.card} />
    )
}