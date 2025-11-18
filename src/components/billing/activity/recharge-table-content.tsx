import React from 'react';
import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table';
import { RechargeRow } from "@/components/billing/activity/recharge-row";
import { RechargeActivity } from '@/lib/schema/api-response/billing';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';

interface Props{
  activities: BillingRouterOutputs['getCardActivities']['activities'] ;
}
export const RechargeTableContent = ({ activities }: Props) => (
  <div className="rounded-md border">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date & Time</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Points</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {activities.map((activity) => (
          <RechargeRow key={activity.id} activity={activity} />
        ))}
      </TableBody>
    </Table>
  </div>
)