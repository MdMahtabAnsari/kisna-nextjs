"use client";
import { CardInfo, CardInfoSkeleton } from '@/components/recharge/recharge-card/card-info';
import { getCardInformation } from "@/lib/api/shop-owner/card";
import { useEffect,useState,useCallback } from "react";
import { Information } from "@/lib/schema/api-response/card";
import {toast} from 'sonner'

export const Info = ({ cardNo }: { cardNo: string }) => {
    const [cardInfo, setCardInfo] = useState<Information | null>(null);

    const fetchCardInfo = useCallback(async () => {
        setCardInfo(null);
        const response = await getCardInformation(cardNo);
        if (response.status === 'success') {
            setCardInfo(response.data);
        } else {
            toast.error(response.message || 'Failed to fetch card information');
        }
    }, [cardNo]);

    useEffect(() => {
        fetchCardInfo();
    }, [fetchCardInfo]);

    return(
        cardInfo ? <CardInfo selectedCard={cardInfo} /> : <CardInfoSkeleton />
    )
}