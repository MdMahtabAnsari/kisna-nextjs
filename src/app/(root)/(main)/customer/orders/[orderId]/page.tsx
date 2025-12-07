import { Order } from "@/components/orders/order";
import { api } from "@/trpc/server";

export default async function Page({params}: {params: Promise<{orderId: string}>}) {
    const {orderId} = await params;
    const order = await api.user.order.getOrderById(orderId);
    return <Order order={order} />;
}