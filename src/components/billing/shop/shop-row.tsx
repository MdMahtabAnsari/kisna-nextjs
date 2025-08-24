import React from 'react';
import { TableRow, TableCell } from '@/components/ui/table';
import { BillingFilter } from '@/lib/schema/api-response/billing';



interface ShopRowProps {
    transaction: BillingFilter;
}

export const ShopRow: React.FC<ShopRowProps> = ({ transaction }) => {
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
            <TableCell>
                <div>
                    <p className="font-medium">{transaction.productName}</p>
                    <p className="text-sm text-gray-500">₹{transaction.productPrice}</p>
                </div>
            </TableCell>
            <TableCell className="font-medium text-red-600">
                ₹{transaction.total}
            </TableCell>
            <TableCell className="font-medium text-green-600">
                {transaction.pointsUsed} pts
            </TableCell>
            <TableCell className="font-medium text-blue-600">
                {transaction.quantity}
            </TableCell>
            <TableCell>
                {new Date(transaction.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    formatMatcher: "best fit"
                })} <br />
                <span className="text-sm text-gray-500">
                    {new Date(transaction.createdAt).toLocaleTimeString('en-IN', {
                        hour: 'numeric',
                        minute: 'numeric',
                        second: 'numeric',
                        hour12: true,
                        formatMatcher: "best fit"
                    })}
                </span>
            </TableCell>
            <TableCell>
                <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                    {transaction.status}
                </span>
            </TableCell>
        </TableRow>
    )
}