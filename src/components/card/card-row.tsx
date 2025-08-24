'use client'

import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { Eye, Edit, MoreHorizontal } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { CardSchema } from '@/lib/schema/api-response/card'
import { Badge } from '@/components/ui/badge'
import { CardTypeEnum } from '@/lib/schema/card'
import { getStatusBadge } from '@/components/recharge/recharge-row'

interface CardRowProps {
    card: CardSchema
    onApproveCard: (cardId: string, shouldBlock: boolean) => void
}
export const getCardTypeBadge = (type:CardTypeEnum) => {
    switch (type) {
        case "STANDARD":
            return <Badge variant="default" className="bg-blue-500">Standard</Badge>
        case "PREMIUM":
            return <Badge variant="secondary">Premium</Badge>
        case "VIP":
            return <Badge variant="destructive">VIP</Badge>
        default:
            return <Badge variant="outline">{type}</Badge>
    }
};

export function CardRow({ card, onApproveCard }: CardRowProps) {
    const router = useRouter()

    return (
        <TableRow key={card.id}>
            <TableCell className="font-mono">
                {card.cardNumber}
            </TableCell>
            <TableCell>
                <div>
                    <div className="font-medium">{card.user?.name || 'N/A'}</div>
                </div>
            </TableCell>
            <TableCell>{(card.points || 0).toLocaleString()}</TableCell>
            <TableCell>{getCardTypeBadge(card.type)}</TableCell>
            <TableCell>{getStatusBadge(card.status)}</TableCell>
            <TableCell>{new Date(card.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                formatMatcher: 'best fit'
            })}</TableCell>
            <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                    {/* <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(`/admin/cards/${card.id}`)}
                    >
                        <Eye className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(`/admin/cards/${card.id}/edit`)}
                    >
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onApproveCard(card.id, card.status === "ACTIVE")}
                    >
                        <MoreHorizontal className="h-4 w-4" />
                    </Button> */}
                    upcoming feature
                </div>
            </TableCell>
        </TableRow>
    )
}