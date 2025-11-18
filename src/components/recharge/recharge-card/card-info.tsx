import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { CreditCard, AlertCircle } from "lucide-react";
import { CardRouterOutputs } from "@/server/api/routers/admin/card";
import { Skeleton } from "@/components/ui/skeleton";

type CardInfoProps = {
    selectedCard: CardRouterOutputs['getCardInformations'];
};

export const CardInfo: React.FC<CardInfoProps> = ({ selectedCard }) => (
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
                        <Label className="text-sm text-gray-600">Card Number</Label>
                        <p className="font-medium">{selectedCard.cardNumber}</p>
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">Status</Label>
                        <span
                            className={`inline-block px-2 py-1 rounded-full text-xs ${selectedCard.status === "ACTIVE"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                                }`}
                        >
                            {selectedCard.status}
                        </span>
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">Customer Name</Label>
                        <p className="font-medium">{selectedCard.cardHolder}</p>
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">User ID</Label>
                        <p className="font-medium">{selectedCard.user.userId}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                        <Label className="text-sm text-gray-600">Current Points</Label>
                        <p className="text-2xl font-bold text-blue-600">
                            {Number(selectedCard.points)} pts
                        </p>
                    </div>
                </div>

                {selectedCard.status !== "ACTIVE" && (
                    <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <AlertCircle className="h-5 w-5 text-red-500" />
                        <span className="text-red-700 text-sm">
                            This card is {selectedCard.status.toLowerCase()}. Recharge may not be allowed.
                        </span>
                    </div>
                )}
            </div>
        </CardContent>
    </Card>
);

export const CardInfoSkeleton: React.FC = () => (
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
                        <Label className="text-sm text-gray-600">Card Number</Label>
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">Status</Label>
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">Customer Name</Label>
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                    <div>
                        <Label className="text-sm text-gray-600">User ID</Label>
                        <Skeleton className="h-4 w-1/4" />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                        <Label className="text-sm text-gray-600">Current Points</Label>
                        <Skeleton className="h-6 w-1/4" />
                    </div>
                </div>

                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                    <span className="text-red-700 text-sm">
                        <Skeleton className="h-4 w-3/4" />
                    </span>
                </div>
            </div>
        </CardContent>
    </Card>
);