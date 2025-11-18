"use client";
import { CardInfo, CardInfoSkeleton } from '@/components/recharge/recharge-card/card-info';
import { api } from "@/trpc/react";

export const Info = ({ cardNo }: { cardNo: string }) => {
    const { data, isPending, error } = api.shopOwner.card.getCardInformation.useQuery(cardNo);

    if (isPending) {
        return <CardInfoSkeleton />;
    }

    if (error || data.card.status !== 'ACTIVE') {
        return null; // If the card is not active, return null
    }

    return (
        <CardInfo selectedCard={data.card} />
    );
}