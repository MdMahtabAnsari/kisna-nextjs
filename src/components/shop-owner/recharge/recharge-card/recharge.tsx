"use client";
import { Info } from "@/components/shop-owner/recharge/recharge-card/info";
import { RechargeInfo } from "@/components/shop-owner/recharge/recharge-card/recharge-info";
import { CardSearch } from "@/components/shop-owner/recharge/recharge-card/search";
import { useState ,useEffect} from "react";

interface RechargeProps {
    cardNumber?: string;
}

export const Recharge = ({ cardNumber = "" }: RechargeProps) => {
    const [cardNo, setCardNo] = useState<string>(cardNumber);

    useEffect(() => {
        setCardNo(cardNumber);
    }, [cardNumber]);

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CardSearch searchTerm={cardNo} onSearchTermChange={setCardNo} />
                {cardNo !== "" && <Info cardNo={cardNo} />}
            </div>
            {cardNo !== "" && <RechargeInfo cardNo={cardNo} />}
        </>
    );
};
