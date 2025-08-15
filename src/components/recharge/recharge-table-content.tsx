import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/table";
import { RechargeRow } from "@/components/recharge/recharge-row";
import { RechargeFilter } from "@/lib/schema/api-response/recharge";

interface RechargeRowProps {
    recharges: RechargeFilter[];
}

export const RechargeTableContent = ({ recharges }: RechargeRowProps) => {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Points</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Processed By</TableHead>
                    <TableHead>Status</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {recharges.map((recharge) => (
                    <RechargeRow key={recharge.id} recharge={recharge} />
                ))}
            </TableBody>
        </Table>
    );
};

export default RechargeTableContent;