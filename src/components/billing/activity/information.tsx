import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';
import { getStatusBadge } from '@/components/recharge/recharge-row';
import { Skeleton } from '@/components/ui/skeleton';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';

interface CardInfoProps {
    cardInfo: BillingRouterOutputs['getCardInformation'];
}

export const Information: React.FC<CardInfoProps> = ({ cardInfo }) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Card Information
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm text-gray-600">Card Number</label>
                        <p className="font-medium">{cardInfo.cardNumber}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Status</label>
                        <div className="mt-1">
                            {getStatusBadge(cardInfo.status)}
                        </div>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Customer</label>
                        <p className="font-medium">{cardInfo.cardHolder}</p>
                        <p className="text-sm text-gray-500">{cardInfo.user.userId}</p>
                    </div>
                    <div>
                        <label className="text-sm text-gray-600">Last Activity</label>
                        <p className="font-medium">
                            {cardInfo.lastActivity
                                ? new Date(cardInfo.lastActivity).toLocaleDateString('en-IN', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit',
                                    formatMatcher: 'best fit'
                                })
                                : '-'}
                        </p>
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
);


export function InformationSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Card Information
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm text-gray-600">Card Number</label>
                            <Skeleton className="h-4 w-32 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Status</label>
                            <div className="mt-1">
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Customer</label>
                            <Skeleton className="h-4 w-32 mt-1" />
                            <Skeleton className="h-4 w-24 mt-1" />
                        </div>
                        <div>
                            <label className="text-sm text-gray-600">Last Activity</label>
                            <Skeleton className="h-4 w-32 mt-1" />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}