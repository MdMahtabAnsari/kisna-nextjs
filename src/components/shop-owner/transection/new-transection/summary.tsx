"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, Save } from "lucide-react";
import { useState, useEffect, useCallback} from 'react'
import { CardRouterOutputs } from "@/server/api/routers/shop-owner/card";

export interface CartItem {
    name: string;
    price: string;
    quantity: number;
}

interface TransactionSummaryProps {
    cart: CartItem[];
    customer: CardRouterOutputs['getCardInformation']['card'];
    onProcessTransaction: () => void;
    isProcessing: boolean;
}

export function TransactionSummary({
    cart,
    customer,
    onProcessTransaction,
    isProcessing
}: TransactionSummaryProps) {
    const [pointsToUse, setPointsToUse] = useState<number>(0);

    const getTotalAmount = useCallback(() => {
        const points = cart.reduce((total, item) => total + (Number(item.price) * item.quantity), 0);
        setPointsToUse(points);
    }, [cart]);

    useEffect(() => {
        getTotalAmount();
    }, [customer, cart, getTotalAmount]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Calculator className="h-5 w-5 mr-2" />
                    Transaction Summary
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total:</span>
                        <span>₹{pointsToUse.toFixed(2)}</span>
                    </div>
                </div>

                {customer && (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-700">
                            Remaining Points: {(Number(customer.points) - pointsToUse).toFixed(2)}
                        </p>
                    </div>
                )}

                <Button
                    onClick={onProcessTransaction}
                    disabled={isProcessing  || cart.length === 0 || Number(customer.points) < pointsToUse}
                    className="w-full"
                >
                    {isProcessing ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Processing...
                        </>
                    ) : (
                        <>
                            <Save className="h-4 w-4 mr-2" />
                            Complete Transaction
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}