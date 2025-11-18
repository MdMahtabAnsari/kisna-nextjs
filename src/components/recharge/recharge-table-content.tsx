import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/table";
import { RechargeRow } from "@/components/recharge/recharge-row";
import { RechargeRouterOutputs } from "@/server/api/routers/admin/recharge";

interface RechargeRowProps {
    recharges: RechargeRouterOutputs['filterRecharges']['recharges'];
}

export const RechargeTableContent = ({ recharges }: RechargeRowProps) => {
    return (
        <div className="rounded-md border">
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
        </div>
    );
};

export default RechargeTableContent;