import React from 'react';
import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table';
import { ShopRow } from '@/components/billing/shop/shop-row';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';

interface Props {
    transactions: BillingRouterOutputs['filteredTransactions']['transactions'];
}

export const ShopTableContent: React.FC<Props> = ({ transactions }) => {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Product</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Point Used</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {transactions.map((transaction) => (
                    <ShopRow key={transaction.id} transaction={transaction} />
                ))}
            </TableBody>
        </Table>
    )
}