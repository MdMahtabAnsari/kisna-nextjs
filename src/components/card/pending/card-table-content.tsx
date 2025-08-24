import { Table,TableHeader,TableRow,TableBody,TableHead } from "@/components/ui/table";
import { CardTableRow } from "@/components/card/pending/table-raw";
import { CardPendingSchema } from "@/lib/schema/api-response/card";

interface Props {
    cards: CardPendingSchema[]
    openDetails: (card: Props['cards'][number]) => void;
    handleApproveCard: (cardId: string) => void;
    handleRejectCard: (cardId: string) => void;
    loadingActions: Record<string, 'approve' | 'reject'>;
}


export function CardsTableContent({ cards, openDetails, handleApproveCard, handleRejectCard, loadingActions }: Props) {

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Card Number</TableHead>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>User ID</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Aadhaar</TableHead>
                        <TableHead>Applied Date</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cards.map((item) => (
                        <CardTableRow
                            key={item.id}
                            card={item}
                            openDetails={openDetails}
                            handleApproveCard={handleApproveCard}
                            handleRejectCard={handleRejectCard}
                            loadingAction={loadingActions[item.id] ? item.id : undefined}
                            actionType={loadingActions[item.id]}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}