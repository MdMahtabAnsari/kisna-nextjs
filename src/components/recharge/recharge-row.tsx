import { TableRow, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { RechargeRouterOutputs } from "@/server/api/routers/admin/recharge";



interface RechargeRowProps {
    recharge: RechargeRouterOutputs['filterRecharges']['recharges'][number];
}

export const getStatusBadge = (status: string) => {
        switch (status) {
            case 'COMPLETED':
                return <Badge className="bg-green-500">Completed</Badge>
            case 'FAILED':
                return <Badge variant="destructive">Failed</Badge>
            case 'PENDING':
                return <Badge variant="secondary">Pending</Badge>
            case 'CANCELLED':
                return <Badge variant="outline">Cancelled</Badge>
            case 'REFUNDED':
                return <Badge variant="outline">Refunded</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

export const RechargeRow = ({recharge}: RechargeRowProps) => {

    return (
        <TableRow key={recharge.id}>
            <TableCell className="font-medium">{recharge?.payment?.paymentId || "N/A"}</TableCell>
            <TableCell>{recharge.card.cardNumber}</TableCell>
            <TableCell>
                <div>
                    <p className="font-medium">{recharge.card.cardHolder}</p>
                    <p className="text-sm text-gray-500">{recharge.card.user.userId}</p>
                </div>
            </TableCell>
            <TableCell className="font-medium text-green-600">
                ₹{Number(recharge.payment?.amount).toFixed(2)}
            </TableCell>
            <TableCell className="font-medium text-blue-600">
                {Number(recharge.points).toFixed(2)} pts
            </TableCell>
            <TableCell>
                {new Date(recharge.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    formatMatcher: 'best fit'
                })} <br />
                <span className="text-sm text-gray-500">
                    {new Date(recharge.createdAt).toLocaleTimeString('en-IN', {
                        hour: 'numeric',
                        minute: 'numeric',
                        second: 'numeric',
                        hour12: true,
                        formatMatcher: 'best fit'
                    })}
                </span>
            </TableCell>
            <TableCell className="text-sm">{recharge.rechargeBy.name}</TableCell>
            <TableCell>{getStatusBadge(recharge.payment?.status || '')}</TableCell>
        </TableRow>
    );
};

export default RechargeRow;