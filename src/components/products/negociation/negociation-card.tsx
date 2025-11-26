import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Check, X, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { NegotiationRouterOutputs } from "@/server/api/routers/user/negotiation";

export interface NegotiationCardProps {
    negotiation: NegotiationRouterOutputs['getNegotiationsByProductId']['negotiations'][number];
    isOwner: boolean;
    onAccept?: (id: string) => void;
    onReject?: (id: string) => void;
    onCancel?: (id: string) => void;
}

export function NegotiationCard({
    negotiation,
    isOwner,
    onAccept,
    onReject,
    onCancel,
}: NegotiationCardProps) {
    const total = negotiation.proposedPrice * negotiation.quantity;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "PENDING":
                return <Badge className="bg-yellow-500/15 text-yellow-600">Pending</Badge>;
            case "ACCEPTED":
                return <Badge className="bg-green-500/15 text-green-600">Accepted</Badge>;
            case "REJECTED":
                return <Badge className="bg-red-500/15 text-red-600">Rejected</Badge>;
            case "CANCELLED":
                return <Badge className="bg-gray-500/15 text-gray-600">Cancelled</Badge>;
            default:
                return null;
        }
    };

    return (
        <Card className="w-full shadow-md rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={negotiation.user.photo || ''} alt={negotiation.user.name} />
                        <AvatarFallback className="bg-blue-500 text-white font-semibold">
                            {negotiation.user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-base font-semibold">{negotiation.user.name}</CardTitle>
                        <p className="text-xs text-gray-500">{negotiation.user.userId}</p>
                    </div>
                </div>
                {getStatusBadge(negotiation.status)}
            </CardHeader>

            <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="font-medium">Price:</span>
                    <span className="font-semibold">₹{Number(negotiation.proposedPrice).toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="font-medium">Qty:</span>
                    <span>{Number(negotiation.quantity)}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="font-medium">Total:</span>
                    <span className="font-semibold text-green-600">
                        ₹{total.toFixed(2)}
                    </span>
                </div>

                <div className="border-t pt-3 space-y-1 text-sm text-gray-600">
                    <p>📞 {negotiation.user.phone}</p>
                    <p>✉️ {negotiation.user.email}</p>
                </div>

                {isOwner && negotiation.status === "PENDING" && (
                    <div className="flex gap-2 mt-2">
                        <Button
                            onClick={() => onAccept && onAccept(negotiation.id)}
                            className="flex-1 bg-green-500 hover:bg-green-600 cursor-pointer"
                        >
                            <Check className="w-4 h-4 mr-1" /> Accept
                        </Button>
                        <Button
                            onClick={() => onReject && onReject(negotiation.id)}
                            className="flex-1 bg-red-500 hover:bg-red-600 cursor-pointer"
                            variant="destructive"
                        >
                            <X className="w-4 h-4 mr-1" /> Reject
                        </Button>
                    </div>
                )}
                {
                    !isOwner && negotiation.status === "PENDING" && (
                        <div className="flex gap-2 mt-2">
                            <Button
                                onClick={() => onCancel && onCancel(negotiation.id)}
                                className="flex-1 bg-red-500 hover:bg-red-600 cursor-pointer"
                                variant="destructive"
                            >
                                <X className="w-4 h-4 mr-1" /> Cancel
                            </Button>
                        </div>
                    )
                }

                <div className="flex items-center text-xs text-gray-400 mt-2">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(negotiation.createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </div>
            </CardContent>
        </Card>
    );
}

export function NegotiationCardSkeleton() {
    return (
        <Card className="w-full shadow-md rounded-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div className="flex items-center space-x-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-1">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-3 w-20" />
                    </div>
                </div>
                <Skeleton className="h-6 w-16 rounded-full" />
            </CardHeader>

            <CardContent className="space-y-3">
                {/* Price, Qty, Total rows */}
                <div className="flex justify-between">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-4 w-16" />
                </div>

                <div className="flex justify-between">
                    <Skeleton className="h-4 w-8" />
                    <Skeleton className="h-4 w-6" />
                </div>

                <div className="flex justify-between">
                    <Skeleton className="h-4 w-10" />
                    <Skeleton className="h-4 w-20" />
                </div>

                {/* Contact info section */}
                <div className="border-t pt-3 space-y-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-36" />
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 mt-2">
                    <Skeleton className="h-9 flex-1" />
                    <Skeleton className="h-9 flex-1" />
                </div>

                {/* Timestamp */}
                <div className="flex items-center mt-2">
                    <Skeleton className="h-3 w-3 mr-1" />
                    <Skeleton className="h-3 w-16" />
                </div>
            </CardContent>
        </Card>
    );
}