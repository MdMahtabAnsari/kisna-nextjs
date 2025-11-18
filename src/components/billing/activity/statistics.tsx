import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Activity, ShoppingCart, TrendingUp } from 'lucide-react';
import { CardStatistics } from '@/lib/schema/api-response/billing';
import { Skeleton } from '@/components/ui/skeleton';
import { BillingRouterOutputs } from '@/server/api/routers/admin/billing';

interface CardStatisticsProps {
    cardInfo: BillingRouterOutputs['getCardStatistics'];
}

export const Statistics: React.FC<CardStatisticsProps> = ({ cardInfo }) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Card Statistics
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                    <div className="h-8 w-8 mx-auto mb-2 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-sm">P</span>
                    </div>
                    <p className="text-sm text-gray-600">Current Points</p>
                    <p className="text-xl font-bold text-blue-600">{Number(cardInfo.points).toFixed(2)} pts</p>
                </div>
                <div className="text-center">
                    <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                    <p className="text-sm text-gray-600">Total Spent</p>
                    <p className="text-xl font-bold text-red-600">{cardInfo.totalPointsSpent} pts</p>
                </div>
                <div className="text-center">
                    <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="text-sm text-gray-600">Total Recharged</p>
                    <p className="text-xl font-bold text-purple-600">₹{cardInfo.totalRecharges}</p>
                </div>
            </div>
        </CardContent>
    </Card>
);

export function StatisticsSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Card Statistics
                </CardTitle>
            </CardHeader>
            <CardContent>
            <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                        <div className="h-8 w-8 mx-auto mb-2 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-blue-600 font-bold text-sm">P</span>
                        </div>
                        <p className="text-sm text-gray-600">Current Points</p>
                        <Skeleton className="h-4 w-32 mt-1 mx-auto" />
                    </div>
                    <div className="text-center">
                        <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                        <p className="text-sm text-gray-600">Total Spent</p>
                        <Skeleton className="h-4 w-32 mt-1 mx-auto" />
                    </div>
                    <div className="text-center">
                        <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                        <p className="text-sm text-gray-600">Total Recharged</p>
                        <Skeleton className="h-4 w-32 mt-1 mx-auto" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}