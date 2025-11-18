import {
    Table,
    TableBody,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { TransactionRow } from "@/components/transection/transection-row";
import { TransactionRouterOutput } from "@/server/api/routers/admin/transaction";



interface Props {
    transactions: TransactionRouterOutput['filteredTransactions']['transactions'];
    onViewDetails: (transaction: TransactionRouterOutput['filteredTransactions']['transactions'][number]) => void;
    onRefund?: (transactionId: string) => void;
    loadingActions?: Record<string, 'refund'>;
    showRefundButton?: boolean;
}

export function TransectionTableContent({
    transactions,
    onViewDetails,
    onRefund,
    loadingActions,
    showRefundButton
}: Props) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Shop</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Product Price</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Points Used</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {
                    transactions.map((transaction) => (
                        <TransactionRow
                            key={transaction.id}
                            transaction={transaction}
                            onRefund={onRefund}
                            onViewDetails={onViewDetails}
                            loadingAction={loadingActions ? loadingActions[transaction.id] : undefined}
                            actionType={loadingActions ? loadingActions[transaction.id] : undefined}
                            showRefundButton={showRefundButton}
                        />
                    ))
                }
            </TableBody>
        </Table>
    );
}