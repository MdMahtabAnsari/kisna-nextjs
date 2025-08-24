"use client";
import { RechargeDetails, RechargeDetailsSkeleton } from "@/components/customer/recharge/create-recharge/recharge-detail";
import { useState, useEffect } from "react";
import { CardInfo, CardInfoSkeleton } from "@/components/customer/recharge/create-recharge/card-info";
import { getCardInformation } from "@/lib/api//user/card";
import { Information } from "@/lib/schema/api-response/card";
import { toast } from "sonner";
import { CreditCard } from "lucide-react";


export const Recharge = () => {
    const [info, SetInfo] = useState<Information | null>(null);
    const [notFound, setNotFound] = useState(false);

    const fetchCardInformation = async () => {
        const data = await getCardInformation();
        if (data.status === "success") {
            SetInfo(data.data);
        }
        else if (data.statusCode === 404) {
            setNotFound(true);
            SetInfo(null);
            toast.error(data.message);
        }
        else {
            toast.error(data.message);
            SetInfo(null);
        }
    };

    useEffect(() => {
        fetchCardInformation();
    }, []);

    if (notFound) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">No Card Found</h2>
                    <p className="text-gray-600 mb-4">You don&apos;t have a card yet or it&apos;s not activated.</p>
                    <p className="text-sm text-gray-500">Please contact an admin to get your card activated.</p>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {info !== null ? <CardInfo myCard={info} /> : <CardInfoSkeleton />}
            </div>
            {info !== null ? <RechargeDetails details={info} /> : <RechargeDetailsSkeleton />}
        </>
    );
};
