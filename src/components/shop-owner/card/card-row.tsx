'use client'

import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { useRouter } from 'next/navigation'
import { getStatusBadge } from '@/components/recharge/recharge-row'
import { getCardTypeBadge } from '@/components/card/card-row'
import { CreditCard } from 'lucide-react';
import { CardRouterOutputs } from '@/server/api/routers/shop-owner/card'
interface CardRowProps {
    card: CardRouterOutputs['filteredCards']['cards'][number]
}


export function CardRow({ card }: CardRowProps) {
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
                {
                    card.status === "ACTIVE"&&(
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => router.push(`/shop/recharge?cardNo=${card.cardNumber}`)}
                        >
                            <CreditCard className="h-4 w-4" />
                        </Button>
                    )
                }
            </TableCell>
        </TableRow>
    )
}