import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CardRow } from './card-row'
import { CardRouterOutputs } from '@/server/api/routers/shop-owner/card'



interface CardsTableContentProps {
    cards: CardRouterOutputs['filteredCards']['cards'];
}

export function CardsTableContent({
    cards,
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
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}