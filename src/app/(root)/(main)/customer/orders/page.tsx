import { OrderTable } from "@/components/orders/order-table";
import { Stats } from "@/components/orders/stats";

export default function Page() {
    return (
        <div className="space-y-6">
            <Stats />
            <OrderTable />

        </div>
    );
}