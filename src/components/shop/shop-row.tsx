'use client';

import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, User as UserIcon, Phone, Calendar, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { ShopStatusEnum } from "@/lib/schema/shop";
import { ShopRouterOutputs } from "@/server/api/routers/admin/shop";

interface ShopRowProps {
    shop: ShopRouterOutputs['filterShops']['shops'][number];
    onCloseShop: (shopId: string) => void;
    loadingAction?: string;
    actionType?: 'running' | 'close';
    onOpenShop: (shopId: string) => void;
};

export const ShopRow = ({
    shop,
    onCloseShop,
    loadingAction,
    actionType,
    onOpenShop
}: ShopRowProps) => {
    const isThisShopLoading = loadingAction === shop.id;
    const getStatusBadge = (status: ShopStatusEnum) => {
        switch (status) {
            case "RUNNING":
                return <Badge className="bg-green-500 hover:bg-green-600"><CheckCircle className="h-3 w-3 mr-1" />Running</Badge>
            case "CLOSED":
                return <Badge variant="destructive"><XCircle className="h-3 w-3 mr-1" />Closed</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <TableRow key={shop.id}>
            {/* Shop Name */}
            <TableCell>
                <p className="font-medium">{shop.name}</p>
            </TableCell>

            {/* Address with line-clamp */}
            <TableCell className="max-w-48">
                <div className="flex items-start">
                    <MapPin className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0 text-gray-500" />
                    <p className="text-sm text-gray-500 line-clamp-2" title={shop.address}>
                        {shop.address}
                    </p>
                </div>
            </TableCell>

            {/* Phone */}
            <TableCell>
                <div className="flex items-center">
                    <Phone className="h-3 w-3 mr-1 text-gray-500" />
                    <p className="text-sm">{shop.phone}</p>
                </div>
            </TableCell>

            {/* Owner Name */}
            <TableCell>
                <div className="flex items-center">
                    <UserIcon className="h-3 w-3 mr-1 text-gray-500" />
                    <p className="font-medium">{shop.owner.name}</p>
                </div>
            </TableCell>

            {/* Owner User ID */}
            <TableCell>
                <p className="text-sm text-gray-500">{shop.owner.userId}</p>
            </TableCell>

            {/* Status */}
            <TableCell>
                {getStatusBadge(shop.status)}
            </TableCell>

            {/* Created Date */}
            <TableCell>
                <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1 text-gray-500" />
                    <p className="text-sm text-gray-500">
                        {new Date(shop.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                            formatMatcher: 'best fit'
                        })}
                    </p>
                </div>
            </TableCell>

            {/* Actions */}
            <TableCell>
                <div className="flex space-x-2">
                    {shop.status === 'RUNNING' && (
                        <Button
                            size="sm"
                            variant="destructive"
                            className="cursor-pointer"
                            onClick={() => onCloseShop(shop.id)}
                            disabled={isThisShopLoading}
                        >
                            {isThisShopLoading && actionType === 'close' ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                </>
                            ) : (
                                'Close'
                            )}
                        </Button>
                    )}
                    {shop.status === 'CLOSED' && (
                        <Button
                            size="sm"
                            className="cursor-pointer"
                            onClick={() => onOpenShop(shop.id)}
                            disabled={isThisShopLoading}
                        >
                            {isThisShopLoading && actionType === 'running' ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                </>
                            ) : (
                                'Reopen'
                            )}
                        </Button>
                    )}
                </div>
            </TableCell>
        </TableRow>
    );
};