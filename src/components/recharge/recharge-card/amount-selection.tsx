"use client"
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";


type AmountSelectionProps = {
    rechargeAmount: string;
    onAmountChange: (amount: string) => void;
};

export const AmountSelection: React.FC<AmountSelectionProps> = ({
    rechargeAmount,
    onAmountChange
}) => (
    <div className="space-y-4">
        <div>
            <Label htmlFor="rechargeAmount">Recharge Amount (₹)</Label>
            <Input
                id="rechargeAmount"
                type="number"
                value={rechargeAmount}
                onChange={(e) => onAmountChange(e.target.value)}
                placeholder="Enter amount"
                min="1"
                step="0.01"
            />
        </div>

        <div>
            <Label>Quick Amount Selection</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
                {[100, 200, 500,1000,2000,5000].map((amount) => (
                    <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => onAmountChange(amount.toString())}
                        className="text-sm"
                    >
                        ₹{amount}
                    </Button>
                ))}
            </div>
        </div>
    </div>
);