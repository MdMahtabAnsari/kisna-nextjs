import React from 'react';
import { TableRow, TableCell } from '@/components/ui/table';
import { getActivityBadge } from '@/components/billing/activity/recharge-row';
import { getStatusBadge } from '@/components/recharge/recharge-row';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';



interface TransactionRowProps {
  activity: BillingRouterOutputs['getCardActivities']['activities'][number];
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
      {'shop' in activity ? activity.shop.name : 'N/A'}
    </TableCell>
    <TableCell className="font-medium text-gray-900">
      {'productName' in activity ? activity.productName : 'N/A'}
    </TableCell>
    <TableCell className={`font-medium ${'productPrice' in activity && Number(activity.productPrice) > 0 ? 'text-green-600' : 'text-red-600'}`}>
      {'productPrice' in activity ? Number(activity.productPrice) : 0}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      {'quantity' in activity ? activity.quantity : 0}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      ₹{'total' in activity ? Number(activity.total) : 0}
    </TableCell>
    <TableCell className="font-medium text-blue-600">
      {'pointsUsed' in activity ? `${activity.pointsUsed} pts` : '0 pts'}
    </TableCell>
    <TableCell>
        {getStatusBadge('status' in activity ? activity.status : 'N/A')}
    </TableCell>
  </TableRow>
)