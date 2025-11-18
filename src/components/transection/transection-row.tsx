'use client';
import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { getStatusBadge } from "@/components/recharge/recharge-row";
import { Loader2 } from "lucide-react";
import { TransactionRouterOutput } from "@/server/api/routers/admin/transaction";



interface TransactionRowProps {
    transaction: TransactionRouterOutput['filteredTransactions']['transactions'][number];
    onViewDetails: (transaction: TransactionRouterOutput['filteredTransactions']['transactions'][number]) => void;
    onRefund?: (transactionId: string) => void;
    showRefundButton?: boolean;
    loadingAction?: string;
    actionType?: 'refund';
}


export function TransactionRow({
    transaction,
    onViewDetails,
    onRefund,
    showRefundButton=false,
    loadingAction,
    actionType

}: TransactionRowProps) {
    const isThisTransactionLoading = loadingAction === transaction.id;
    return (
        <TableRow key={transaction.id}>
            <TableCell className="font-medium">{transaction.id}</TableCell>
            <TableCell>{transaction.card.cardNumber}</TableCell>
            <TableCell>
                <div>
                    <p className="font-medium">{transaction.card.cardHolder}</p>
                    <p className="text-sm text-gray-500">{transaction.card.user.userId}</p>
                </div>
            </TableCell>
            <TableCell className="text-sm">{transaction.shop.name}</TableCell>
            <TableCell>
                <p className="font-medium">{transaction.productName}</p>
            </TableCell>
            <TableCell className="font-medium text-red-600">
                ₹{Number(transaction.productPrice).toFixed(2)}
            </TableCell>
            <TableCell>
                {transaction.quantity}
            </TableCell>
            <TableCell className="font-medium text-green-600">
                {Number(transaction.pointsUsed).toFixed(2)} pts
            </TableCell>
            <TableCell>
                {new Date(transaction.createdAt).toLocaleDateString('en-IN')} <br />
                <span className="text-sm text-gray-500">
                    {new Date(transaction.createdAt).toLocaleTimeString('en-IN')}
                </span>
            </TableCell>
            <TableCell>{getStatusBadge(transaction.status)}</TableCell>
            <TableCell>
                <div className="flex space-x-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onViewDetails(transaction)}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    {transaction.status === 'COMPLETED' && showRefundButton && (
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onRefund?.(transaction.id)}
                            disabled={isThisTransactionLoading}
                            className="text-orange-600"
                        >
                            {
                                isThisTransactionLoading && actionType === 'refund' ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    'Refund'
                                )
                            }
                        </Button>
                    )}
                </div>
            </TableCell>
        </TableRow>
    );
}