import React from 'react';
import { Table, TableHeader, TableRow, TableHead, TableBody } from '@/components/ui/table';
import { TransectionActivity } from '@/lib/schema/api-response/billing';
import { TransactionRow } from '@/components/billing/activity/transaction-row';

interface Props {
  activities: TransectionActivity[];
}

export const TransactionTableContent = ({ activities }: Props) => (
  <div className="rounded-md border">
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date & Time</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Shop</TableHead>
          <TableHead>Product Name</TableHead>
          <TableHead>Product Price</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Total</TableHead>
          <TableHead>Point Used</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {activities.map(activity => (
          <TransactionRow key={activity.id} activity={activity} />
        ))}
      </TableBody>
    </Table>
  </div>
);