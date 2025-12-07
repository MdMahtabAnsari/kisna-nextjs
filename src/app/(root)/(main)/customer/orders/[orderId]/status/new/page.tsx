import { StatusForm } from "@/components/orders/status/status-form";

export default async function Page({params}: {params: Promise<{orderId: string}>}) {
    const {orderId} = await params;
    return <StatusForm orderId={orderId} userRole="USER" />;
}