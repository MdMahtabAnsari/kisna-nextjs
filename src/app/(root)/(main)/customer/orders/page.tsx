import { OrderTable } from "@/components/orders/order-table";

export default function Page() {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">My Orders</h1>
            <OrderTable />
        </div>
    );
}