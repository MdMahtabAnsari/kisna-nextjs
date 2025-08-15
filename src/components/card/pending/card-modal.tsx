import { Modal } from "@/components/modal";
import { usePendingCardStore } from "@/stores/pendind-card-modal";
import { UserInformation } from "@/components/card/pending/user-information";
import { CardPendingSchema } from "@/lib/schema/api-response/card";

interface UserInformationProps {
    card: CardPendingSchema;
    onApprove: (cardId: string) => void;
    onReject: (cardId: string) => void;
}

export function PendingCardModal({card, onApprove, onReject}: UserInformationProps) {
    const isOpen = usePendingCardStore((state) => state.isOpen);
    const onClose = usePendingCardStore((state) => state.onClose);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Pending Card Details"
            description="Review the details of the pending card application."
        >
            <UserInformation
                card={card}
                onApprove={onApprove}
                onReject={onReject}
            />
        </Modal>
    );
}