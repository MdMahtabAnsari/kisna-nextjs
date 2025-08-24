"use client";
import { useState, useEffect, useCallback } from 'react';
import { RechargeDetails, RechargeDetailsSkeleton } from './recharge-details';
import { Information } from "@/lib/schema/api-response/card";
import { getCardInformation } from "@/lib/api/card";


export const RechargeInfo = ({ cardNo }: { cardNo: string }) => {
    const [cardInfo, setCardInfo] = useState<Information | null>(null);

    const fetchCardInfo = useCallback(async () => {
        setCardInfo(null);
        const response = await getCardInformation(cardNo);
        if (response.status === 'success') {
            setCardInfo(response.data);
        } else {
            setCardInfo(null);
        }
    }, [cardNo]);

    useEffect(() => {
        fetchCardInfo();
    }, [fetchCardInfo]);

    if(cardInfo && cardInfo.status!=="ACTIVE"){
        return null; // If the card is not active, return null
    }


    return (
        cardInfo ? <RechargeDetails details={cardInfo} /> : <RechargeDetailsSkeleton />
    );
}