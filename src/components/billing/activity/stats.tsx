"use client"
import { Information, InformationSkeleton } from "@/components/billing/activity/information";
import { Statistics, StatisticsSkeleton } from "@/components/billing/activity/statistics";
import {api} from '@/trpc/react';

export function Stats({ cardNo }: { cardNo: string }) {

    const { data: cardInfoData,isPending: cardInfoIsPending,error: cardInfoError } = api.admin.billing.getCardInformation.useQuery(cardNo);
    const { data: cardStatsData,isPending: cardStatsIsPending,error: cardStatsError } = api.admin.billing.getCardStatistics.useQuery(cardNo);


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {
                !cardInfoIsPending && !cardInfoError ? <Information cardInfo={cardInfoData} /> : <InformationSkeleton />
            }
            {
                !cardStatsIsPending && !cardStatsError ? <Statistics cardInfo={cardStatsData} /> : <StatisticsSkeleton />
            }
        </div>
    );
}