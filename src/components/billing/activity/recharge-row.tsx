import React from 'react';
import { TableRow, TableCell } from '@/components/ui/table';
import { ActivityEnum } from '@/lib/schema/billing';
import { Badge } from '@/components/ui/badge';
import { RechargeActivity } from '@/lib/schema/api-response/billing';
import { getStatusBadge } from '@/components/recharge/recharge-row';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';


interface RechargeRowProps {
  activity: BillingRouterOutputs['getCardActivities']['activities'][number];
}

export const getActivityBadge = (type: ActivityEnum) => {
  return type === 'TRANSECTION'
    ? <Badge variant="outline" className="text-red-600 border-red-200">Transaction</Badge>
    : <Badge variant="outline" className="text-green-600 border-green-200">Recharge</Badge>
}

export const RechargeRow: React.FC<RechargeRowProps> = ({ activity }) => {
  const pointsNumber = 'points' in activity
    ? Number(activity.points)
    : 'pointsUsed' in activity
      ? Number(activity.pointsUsed)
      : 0;

  return (
    <TableRow key={activity.id}>
      <TableCell>
        {new Date(activity.createdAt).toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          formatMatcher: 'best fit'
        })} <br />
        <span className="text-sm text-gray-500">
          {new Date(activity.createdAt).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            formatMatcher: 'best fit'
          })}
        </span>
      </TableCell>
      <TableCell>
        {getActivityBadge("RECHARGE")}
      </TableCell>
      <TableCell className={`font-medium ${'payment' in activity && activity.payment?.amount && Number(activity.payment.amount) > 0 ? 'text-green-600' : 'text-red-600'}`}>
        {'payment' in activity ? Number(activity.payment?.amount) ?? 'N/A' : Number(activity.total) ?? 'N/A'}
      </TableCell>
      <TableCell className="font-medium text-blue-600">
        {pointsNumber > 0 ? '+' : ''}{pointsNumber} pts
      </TableCell>
      <TableCell>
          {getStatusBadge('payment' in activity ? (activity.payment?.status ?? 'N/A') : 'N/A')}
      </TableCell>
    </TableRow>
  );
};