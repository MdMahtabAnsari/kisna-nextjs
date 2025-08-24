"use client";
import { useState, useEffect } from "react";
import { Information } from "@/lib/schema/api-response/card";
import { getCardInformation } from "@/lib/api/user/card";
import { RewardCardWithLargeQR } from "@/components/customer/card/card";
export function CardDetails() {
    const [info, setInfo] = useState<Information | null>(null);

    const fetchCard = async () => {
        const cardInfo = await getCardInformation();
        if (cardInfo.status === "success") {
            setInfo(cardInfo.data);
        }
    };

    useEffect(() => {
        fetchCard();
    }, []);

    if (!info) {
        return null;
    }

    return (
        <RewardCardWithLargeQR card={info} />
    )
}