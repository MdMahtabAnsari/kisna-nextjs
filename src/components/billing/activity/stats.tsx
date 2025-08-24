"use client"
import { useState, useEffect, useCallback} from "react"
import { getCardInformation, getCardStatistics } from "@/lib/api/billing";
import { CardInformation, CardStatistics } from "@/lib/schema/api-response/billing";
import { Information, InformationSkeleton } from "@/components/billing/activity/information";
import { Statistics, StatisticsSkeleton } from "@/components/billing/activity/statistics";
import { toast } from "sonner";

export function Stats({ cardNo }: { cardNo: string }) {
    const [cardInfo, setCardInfo] = useState<CardInformation | null>(null);
    const [cardStats, setCardStats] = useState<CardStatistics | null>(null);

    const fetchCardInfo = useCallback(async () => {
        setCardInfo(null);
        setCardStats(null);
        const info = await getCardInformation(cardNo);
        const stats = await getCardStatistics(cardNo);
        if (info.status === "success") {
            setCardInfo(info.data);
        } else {
            toast.error(info.message);
        }

        if (stats.status === "success") {
            setCardStats(stats.data);
        } else {
            toast.error(stats.message);
        }
    }, [cardNo]);

    useEffect(() => {
        fetchCardInfo();
    }, [fetchCardInfo]);


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {
                cardInfo ? <Information cardInfo={cardInfo} /> : <InformationSkeleton />
            }
            {
                cardStats ? <Statistics cardInfo={cardStats} /> : <StatisticsSkeleton />
            }
        </div>
    );
}