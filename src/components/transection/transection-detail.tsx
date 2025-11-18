"use client";
import { Button } from "@/components/ui/button";
import { getStatusBadge } from "@/components/recharge/recharge-row";
import { TransactionRouterOutput } from "@/server/api/routers/admin/transaction";


interface TransactionDetailProps {
    transection: TransactionRouterOutput['filteredTransactions']['transactions'][number];
    onRefund?: (transactionId: string) => void;
    onClose?: () => void;
    showRefundButton?: boolean;
}

export function TransectionDetail({
    transection,
    onRefund,
    onClose,
    showRefundButton
}: TransactionDetailProps) {
    const handleRefund = () => {
        onRefund?.(transection.id);
        onClose?.();
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-sm text-gray-600">Transaction ID</label>
                    <p className="font-medium">{transection.id}</p>
                </div>
                <div>
                    <label className="text-sm text-gray-600">Status</label>
                    <div className="mt-1">
                        {getStatusBadge(transection.status)}
                    </div>
                </div>
                <div>
                    <label className="text-sm text-gray-600">Card Number</label>
                    <p className="font-medium">{transection.card.cardNumber}</p>
                </div>
                <div>
                    <label className="text-sm text-gray-600">Customer</label>
                    <p className="font-medium">{transection.card.cardHolder}</p>
                    <p className="text-sm text-gray-500">{transection.card.user.userId}</p>
                </div>
                <div>
                    <label className="text-sm text-gray-600">Shop</label>
                    <p className="font-medium">{transection.shop.name}</p>
                </div>
                <div>
                    <label className="text-sm text-gray-600">Date & Time</label>
                    <p className="font-medium">
                        {new Date(transection.createdAt).toLocaleDateString('en-IN',{
                            year: 'numeric',
                            month: 'numeric',
                            day: 'numeric',
                            formatMatcher:"best fit"
                        })}
                    </p>
                    <p className="text-sm text-gray-500">
                        {new Date(transection.createdAt).toLocaleTimeString('en-IN',{
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                            hour12: true,
                            formatMatcher:"best fit"
                        })}
                    </p>
                </div>
            </div>

            <div className="border-t pt-4">
                <h4 className="font-medium mb-3">Product Details</h4>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-gray-600">Product Name</label>
                        <p className="font-medium">{transection.productName}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Product Price</label>
                        <p className="font-medium">₹{Number(transection.productPrice).toFixed(2)}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Point Used</label>
                        <p className="font-medium text-red-600">{Number(transection.pointsUsed).toFixed(2)} pts</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Quantity</label>
                        <p className="font-medium">{transection.quantity}</p>
                    </div>
                </div>
            </div>

            {transection.status === 'COMPLETED' && showRefundButton && (
                <div className="flex justify-end pt-4 border-t">
                    <Button
                        onClick={handleRefund}
                        variant="outline"
                        className="text-orange-600"
                    >
                        Process Refund
                    </Button>
                </div>
            )}
        </div>
    );
}