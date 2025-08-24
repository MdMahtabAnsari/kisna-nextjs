"use client";
import { Button } from "@/components/ui/button";
import { TableRow, TableCell } from "@/components/ui/table";
import { Eye, CheckCircle, XCircle,Loader2 } from "lucide-react";
import { CardPendingSchema } from "@/lib/schema/api-response/card";
interface Props {
    card: CardPendingSchema;
    openDetails: (card: Props['card']) => void;
    handleApproveCard: (id: string) => void;
    handleRejectCard: (id: string) => void;
    loadingAction?: string;
    actionType?: 'approve' | 'reject';
}


export function CardTableRow({ card, openDetails, handleApproveCard, handleRejectCard, loadingAction, actionType }: Props) {
    const isLoading = loadingAction === card.id;
    return (
        <TableRow key={card.id}>
            <TableCell className="font-medium">{card.cardNumber}</TableCell>
            <TableCell>{card.user.name}</TableCell>
            <TableCell>{card.user.userId}</TableCell>
            <TableCell>{card.user.phone}</TableCell>
            <TableCell>{card.user.aadhaarNumber}</TableCell>
            <TableCell>{new Date(card.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                formatMatcher: 'best fit'
            })}</TableCell>
            <TableCell>
                <div className="flex space-x-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openDetails(card)}
                    >
                        <Eye className="h-4 w-4 mr-1" />
                        Review
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => handleApproveCard(card.id)}
                        className="bg-green-500 hover:bg-green-600"
                        disabled={isLoading}
                    >
                        {isLoading && actionType === 'approve' ? (
                            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        ) : (
                            <CheckCircle className="h-4 w-4 mr-1" />
                        )}
                        Approve
                    </Button>
                    <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRejectCard(card.id)}
                        disabled={isLoading}
                    >
                        {isLoading && actionType === 'reject' ? (
                            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        ) : (
                            <XCircle className="h-4 w-4 mr-1" />
                        )}
                        Reject
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    )
}