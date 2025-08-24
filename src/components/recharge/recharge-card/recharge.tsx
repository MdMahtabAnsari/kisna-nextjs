"use client";
import { Info } from "@/components/recharge/recharge-card/info";
import { RechargeInfo } from "@/components/recharge/recharge-card/recharge-info";
import { CardSearch } from "@/components/recharge/recharge-card/search";
import { useState } from "react";

export const Recharge = () => {
    const [cardNo, setCardNo] = useState<string>("");

    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CardSearch searchTerm={cardNo} onSearchTermChange={setCardNo} />
                {
                    cardNo !== "" && (
                        <Info cardNo={cardNo} />
                    )
                }
            </div>
            {
                cardNo !== "" && (
                    <RechargeInfo cardNo={cardNo} />
                )
            }
        </>
    );
}