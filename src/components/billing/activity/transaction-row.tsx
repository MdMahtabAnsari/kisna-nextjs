import React from 'react';
import { TableRow, TableCell } from '@/components/ui/table';
import { TransectionActivity } from '@/lib/schema/api-response/billing';
import { getActivityBadge } from '@/components/billing/activity/recharge-row';
import { getStatusBadge } from '@/components/recharge/recharge-row';



interface TransactionRowProps {
  activity: TransectionActivity;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({ activity }) => (
  <TableRow key={activity.id}>
    <TableCell>
      {new Date(activity.createdAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        formatMatcher: 'best fit'
      })} <br />
      <span className="text-sm text-gray-500">
        {new Date(activity.createdAt).toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          formatMatcher: 'best fit'
        })}
      </span>
    </TableCell>
    <TableCell>
      {getActivityBadge('TRANSECTION')}
    </TableCell>
    <TableCell className="text-sm">
      {activity.shop.name}
    </TableCell>
    <TableCell className="font-medium text-gray-900">
      {activity.productName}
    </TableCell>
    <TableCell className={`font-medium ${activity.productPrice > 0 ? 'text-green-600' : 'text-red-600'}`}>
      {activity.productPrice}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      {activity.quantity}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      ₹{activity.total}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      {activity.pointsUsed} pts
    </TableCell>
    <TableCell>
        {getStatusBadge(activity.status || 'N/A')}
    </TableCell>
  </TableRow>
)