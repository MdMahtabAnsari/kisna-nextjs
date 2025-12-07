import { Card, CardContent } from "@/components/ui/card";
import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { OrderDetails } from "@/components/orders/order-details";
import { AddressDetails } from "@/components/orders/address-details";

interface OrderProps {
    order: OrderRouterOutputs["getOrderById"];
}

export function Order({ order }: OrderProps) {
    return (
        <Card className="w-full h-fit shadow-none bg-transparent border-none">
            <CardContent className="space-y-6">
                <OrderTimeline statuses={order.statuses} orderId={order.id} />
                <OrderDetails order={order} />
                <AddressDetails order={order} />
            </CardContent>
        </Card>
    );
}