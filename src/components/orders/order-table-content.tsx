"use client"

import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { OrderRow } from './order-row'
import { OrderRouterOutputs } from '@/server/api/routers/user/order'

interface OrderTableProps {
    orders: OrderRouterOutputs['filteredOrders']['orders'];
    onViewDetails?: (orderId: string) => void;
}

export const OrderTableContent: React.FC<OrderTableProps> = ({ orders, onViewDetails }) => {

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold">Order ID</TableHead>
                        <TableHead className="font-semibold">Product</TableHead>
                        <TableHead className="text-center font-semibold">Quantity</TableHead>
                        <TableHead className="text-right font-semibold">Price</TableHead>
                        <TableHead className="text-right font-semibold">Total</TableHead>
                        <TableHead className="text-right font-semibold">Commission</TableHead>
                        <TableHead className="font-semibold">Status</TableHead>
                        <TableHead className="font-semibold">Date</TableHead>
                        <TableHead className="font-semibold">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order) => (
                        <OrderRow
                            key={order.id}
                            order={order}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};
