import { getCardInformation } from "@/lib/api/shop-owner/card";
import { useState, useCallback, useEffect } from "react";
import { toast } from 'sonner';
import { Information } from "@/lib/schema/api-response/card";
import { CustomerInfoCard, CustomerInfoCardSkeleton } from "./customer-information-card";



export function InformationCard({ cardNo }: { cardNo: string }) {
    const [customer, setCustomer] = useState<Information | null>(null);

    const fetchCardInfo = useCallback(async () => {
        setCustomer(null);
        const response = await getCardInformation(cardNo);
        if (response.status === 'success') {
            setCustomer(response.data);
        } else {
            toast.error(response.message || 'Failed to fetch card information');
        }
    }, [cardNo]);

    useEffect(() => {
        fetchCardInfo();
    }, [fetchCardInfo]);

    return customer ? <CustomerInfoCard customer={customer} /> : <CustomerInfoCardSkeleton />;
}