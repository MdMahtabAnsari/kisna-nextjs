import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Information } from "@/lib/schema/api-response/card";
import { getCardTypeBadge } from "@/components/card/card-row";
import { getStatusBadge } from "@/components/recharge/recharge-row";


interface CardInfoProps {
    myCard: Information;
}

export function CardInfo({ myCard }: CardInfoProps) {
    return (
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold">Your Kisna Card</h3>
                        <div className="text-blue-100">Current Balance</div>
                    </div>
                    <CreditCard className="h-8 w-8 text-blue-200" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-blue-100 text-sm">Card Number</div>
                        <div className="font-mono text-lg">{myCard.cardNumber}</div>
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Points Balance</div>
                        <div className="text-2xl font-bold">{myCard.points}</div>
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Card Type</div>
                        {getCardTypeBadge(myCard.type)}
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Status</div>
                        {getStatusBadge(myCard.status)}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function CardInfoSkeleton() {
    return (
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-semibold">
                            <Skeleton className="h-6 w-32" />
                        </h3>
                        <div className="text-blue-100">
                            <Skeleton className="h-4 w-24" />
                        </div>
                    </div>
                    <CreditCard className="h-8 w-8 text-blue-200" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <div className="text-blue-100 text-sm">Card Number</div>
                        <Skeleton className="h-6 w-32" />
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Points Balance</div>
                        <Skeleton className="h-8 w-24" />
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Card Type</div>
                        <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                            <Skeleton className="h-4 w-16" />
                        </Badge>
                    </div>
                    <div>
                        <div className="text-blue-100 text-sm">Status</div>
                        <Badge className="bg-green-500 hover:bg-green-600">
                            <Skeleton className="h-4 w-16" />
                        </Badge>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
