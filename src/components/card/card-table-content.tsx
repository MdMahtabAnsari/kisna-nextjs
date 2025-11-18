import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CardRow } from './card-row'
import { CardRouterOutputs } from '@/server/api/routers/admin/card'



interface CardsTableContentProps {
    cards: CardRouterOutputs['filterCards']['cards']
    onApproveCard: (cardId: string, shouldBlock: boolean) => void
}

export function CardsTableContent({
    cards,
    onApproveCard,
}: CardsTableContentProps) {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Card Number</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cards.map((card) => (
                        <CardRow
                            key={card.id}
                            card={card}
                            onApproveCard={onApproveCard}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}