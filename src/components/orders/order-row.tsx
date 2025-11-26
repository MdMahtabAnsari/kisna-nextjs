"use client"
import { TableCell, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { Button } from '@/components/ui/button'
import { Eye, Package } from 'lucide-react'
import { Decimal } from '@/generated/prisma/runtime/client'
import { OrderRouterOutputs } from '@/server/api/routers/user/order'

interface OrderRowProps {
    order: OrderRouterOutputs['filteredOrders']['orders'][number];
    onViewDetails?: (orderId: string) => void;
}

export const OrderRow: React.FC<OrderRowProps> = ({ order, onViewDetails }) => {
    // Get current status
    const currentStatus = order.statuses.find(status => status.isCurrent);

    const getStatusColor = (statusName: string) => {
        const colors: Record<string, string> = {
            PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
            CONFIRMED: 'bg-blue-100 text-blue-800 border-blue-200',
            PROCESSING: 'bg-purple-100 text-purple-800 border-purple-200',
            SHIPPED: 'bg-indigo-100 text-indigo-800 border-indigo-200',
            DELIVERED: 'bg-green-100 text-green-800 border-green-200',
            CANCELLED: 'bg-red-100 text-red-800 border-red-200',
            REFUNDED: 'bg-gray-100 text-gray-800 border-gray-200',
        };
        return colors[statusName] || 'bg-gray-100 text-gray-800';
    };

    const formatPrice = (price: Decimal) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(Number(price));;
    };

    return (
        <TableRow className="hover:bg-gray-50">
            {/* Order ID */}
            <TableCell className="font-medium">
                <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">#{order.id}</span>
                </div>
            </TableCell>

            {/* Product */}
            <TableCell>
                <div className="flex flex-col">
                    <span className="font-medium text-sm">{order.productSnapshot.name}</span>
                    <span className="text-xs text-gray-500">ID: {order.product.id}</span>
                </div>
            </TableCell>

            {/* Quantity */}
            <TableCell className="text-center">
                <Badge variant="outline" className="font-semibold">
                    {order.quantity}
                </Badge>
            </TableCell>

            {/* Price */}
            <TableCell>
                <div className="flex flex-col text-right">
                    <span className="font-semibold text-sm">{formatPrice(order.price)}</span>
                    <span className="text-xs text-gray-500">per unit</span>
                </div>
            </TableCell>

            {/* Total Price */}
            <TableCell>
                <div className="text-right">
                    <span className="font-bold text-green-600">{formatPrice(order.totalPrice)}</span>
                </div>
            </TableCell>

            {/* Commission */}
            <TableCell className="text-right">
                <span className="text-sm text-gray-600">{formatPrice(order.commissionAmount)}</span>
            </TableCell>

            {/* Status */}
            <TableCell>
                {currentStatus && (
                    <Badge className={`${getStatusColor(currentStatus.name)} border font-semibold`}>
                        {currentStatus.name}
                    </Badge>
                )}
            </TableCell>

            {/* Order Date */}
            <TableCell className="text-sm text-gray-600">
                <div className="flex flex-col">
                    <span>{format(new Date(order.createdAt), 'MMM dd, yyyy')}</span>
                    <span className="text-xs text-gray-400">{format(new Date(order.createdAt), 'hh:mm a')}</span>
                </div>
            </TableCell>

            {/* Actions */}
            <TableCell>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails?.(order.id)}
                    className="flex items-center space-x-1"
                >
                    <Eye className="h-3 w-3" />
                    <span>View</span>
                </Button>
            </TableCell>
        </TableRow>
    );
};
