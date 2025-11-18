"use client"
import React from "react";
import { CardTypeEnum } from "@/lib/schema/card";
import { useState, useEffect } from "react";
import {api} from "@/trpc/react";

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

  const [points, setPoints] = useState<number | null>(0);
  const {data, isPending, } = api.common.recharge.getExchangeRate.useQuery(type);

  useEffect(() => {
    if (!isPending && data) {
      setPoints(parseFloat(rechargeAmount) * (Number(data?.points) / Number(data?.amount)));
    }
  }, [isPending, data, rechargeAmount]);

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
              {!isPending
                ? `₹${data?.amount} = ${data?.points} pts`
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