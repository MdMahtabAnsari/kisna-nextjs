"use client";
import { RechargeDetailsSkeleton } from '@/components/recharge/recharge-card/recharge-details';
import { RechargeDetails } from '@/components/shop-owner/recharge/recharge-card/recharge-details';
import {api} from "@/trpc/react";

export const RechargeInfo = ({ cardNo }: { cardNo: string }) => {
     const { data, isPending, error } = api.shopOwner.card.getCardInformation.useQuery(cardNo);
    
    
        if (isPending) {
            return <RechargeDetailsSkeleton />;
        }
    
        if (error || data.card.status !== 'ACTIVE') {
            return null; // If the card is not active, return null
        }
    
    
    
        return (
            <RechargeDetails details={data.card} />
        );
}