import { Modal } from "@/components/modal";
import { TransectionDetail } from "@/components/transection/transection-detail";
import { useTransactionModalStore } from "@/stores/transection-modal";
import { TransactionRouterOutput } from "@/server/api/routers/admin/transaction";


interface TransactionModalProps {
    transection: TransactionRouterOutput['filteredTransactions']['transactions'][number];
    onRefund?: (transactionId: string) => void;
    showRefundButton?: boolean;
}

export function TransectionModal({ transection, onRefund, showRefundButton=false }: TransactionModalProps) {
    const isOpen = useTransactionModalStore((state) => state.isOpen);
    const onClose = useTransactionModalStore((state) => state.onClose);

    const handleRefund = () => {
        onRefund?.(transection.id);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Transaction Details"
            description="Review the details of the transaction."
        >
            <TransectionDetail
                transection={transection}
                onRefund={handleRefund}
                showRefundButton={showRefundButton}
            />
        </Modal>
    );
}
