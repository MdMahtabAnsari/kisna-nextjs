"use client"
import React from "react";
import { ExchangeSchema } from "@/lib/schema/api-response/recharge";
import { CardTypeEnum } from "@/lib/schema/card";
import { getExhangeRate } from "@/lib/api/recharge";
import { useState, useEffect, useCallback } from "react";

type PointNotesProps = {
  rechargeAmount: string;
  type: CardTypeEnum;
  currentPoints: number
};

export const Summary: React.FC<PointNotesProps> = ({
  rechargeAmount,
  type,
  currentPoints
}) => {

  const [exchangeRate, setExchangeRate] = useState<ExchangeSchema | null>(null);
  const [points, setPoints] = useState<number | null>(0);
  const fetchExchangeRate = useCallback(async () => {
    const response = await getExhangeRate({ type: type });
    if (response.status === "success") {
      setExchangeRate(response.data);
    }
  }, [type])
  useEffect(() => {
    fetchExchangeRate();
  }, [fetchExchangeRate]);
  useEffect(() => {
    if (exchangeRate) {
      setPoints(parseFloat(rechargeAmount) * (exchangeRate.points / exchangeRate.amount));
    }
  }, [exchangeRate, rechargeAmount]);
  return (
    <div className="space-y-4">
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Recharge Summary</h4>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Card Type:</span>
            <span className="font-medium">{type}</span>
          </div>
          <div className="flex justify-between">
            <span>Amount:</span>
            <span className="font-medium">
              ₹{parseFloat(rechargeAmount).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Points:</span>
            <span className="font-medium">
              {points !== null ? points.toFixed(2) : 0} pts
            </span>
          </div>
          <div className="flex justify-between border-t border-blue-300 pt-1">
            <span>Exchange Rate:</span>
            <span className="font-medium">
              {exchangeRate
                ? `₹${exchangeRate.amount} = ${exchangeRate.points} pts`
                : "Loading..."}
            </span>
          </div>
          <div className="flex justify-between">
            <span>New Points:</span>
            <span className="font-medium">
              {(Number(currentPoints) + Number(points || 0)).toFixed(2)} pts
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}