"use client";
import { RechargeDetails, RechargeDetailsSkeleton } from './recharge-details';
import { api } from "@/trpc/react";


export const RechargeInfo = ({ cardNo }: { cardNo: string }) => {

    const { data, isPending, error } = api.admin.card.getCardInformations.useQuery({ cardNo });


    if (isPending) {
        return <RechargeDetailsSkeleton />;
    }

    if (error || data.status !== 'ACTIVE') {
        return null; // If the card is not active, return null
    }



    return (
        <RechargeDetails details={data} />
    );
}