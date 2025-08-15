'use client'

import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { Eye, Edit, MoreHorizontal } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { CardSchema } from '@/lib/schema/api-response/card'
import { CardStatusEnum } from '@/lib/schema/card'
import { Badge } from '@/components/ui/badge'


interface CardRowProps {
    card: CardSchema
    onApproveCard: (cardId: string, shouldBlock: boolean) => void
}

export function CardRow({ card, onApproveCard }: CardRowProps) {
    const router = useRouter()
    const getStatusBadge = (status: CardStatusEnum) => {
        switch (status) {
            case "ACTIVE":
                return <Badge variant="default" className="bg-green-500">Active</Badge>
            case "PENDING":
                return <Badge variant="secondary">Pending</Badge>
            case "BLOCKED":
                return <Badge variant="destructive">Blocked</Badge>
            case "EXPIRED":
                return <Badge variant="outline">Expired</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    return (
        <TableRow key={card.id}>
            <TableCell className="font-mono">
                {card.cardNumber.replace(/(\d{4})(?=\d)/g, '$1-')}
            </TableCell>
            <TableCell>
                <div>
                    <div className="font-medium">{card.user?.name || 'N/A'}</div>
                </div>
            </TableCell>
            <TableCell>{(card.points || 0).toLocaleString()}</TableCell>
            <TableCell>{getStatusBadge(card.status)}</TableCell>
            <TableCell>{new Date(card.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                formatMatcher: 'best fit'
            })}</TableCell>
            <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                    <Button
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
                        onClick={() => onApproveCard(card.id, card.status !== "BLOCKED")}
                    >
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </div>
            </TableCell>
        </TableRow>
    )
}