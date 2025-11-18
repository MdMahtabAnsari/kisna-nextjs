"use client";
import { CustomerInfoCard, CustomerInfoCardSkeleton } from "./customer-information-card";
import {api} from "@/trpc/react";
import { cardNo as cardNoSchema} from "@/lib/schema/card";



export function InformationCard({ cardNo }: { cardNo: string }) {
    const { data, isPending,error } = api.shopOwner.card.getCardInformation.useQuery(cardNo, {
        enabled: cardNoSchema.safeParse(cardNo).success
    });


    return !isPending && !error  ? <CustomerInfoCard customer={data.card} /> : <CustomerInfoCardSkeleton />;
}