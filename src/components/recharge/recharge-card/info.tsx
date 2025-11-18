"use client";
import { CardInfo, CardInfoSkeleton } from './card-info';
import {api} from "@/trpc/react";

export const Info = ({ cardNo }: { cardNo: string }) => {
    const { data, isPending, error } = api.admin.card.getCardInformations.useQuery({ cardNo });

    if (isPending) {
        return <CardInfoSkeleton />;
    }

    if (error || data.status !== 'ACTIVE') {
        return null; // If the card is not active, return null
    }

    return (
        <CardInfo selectedCard={data} />
    );
}