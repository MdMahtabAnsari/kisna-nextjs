import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { Card, CardHeader, CardTitle, CardDescription, CardContent,CardFooter } from "@/components/ui/card";
import { Decimal } from "@/generated/prisma/runtime/client";
import { Button } from "@/components/ui/button";
import {ProductMediaModal} from "@/components/orders/media-modal";

interface OrderDetailsProps {
    order: OrderRouterOutputs["getOrderById"];
}

const formatPrice = (price: Decimal | number) => {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
    }).format(Number(price));
};

export function OrderDetails({ order }: OrderDetailsProps) {
    const { productSnapshot, quantity, totalPrice, negotiation, price, commissionAmount } = order;
    const { name,price:productPrice } = productSnapshot;
    const negotiationPrice = negotiation ? negotiation.proposedPrice : null;

    const Row = ({ label, value }: { label: string; value: string | number }) => (
        <div className="flex justify-between items-start py-2">
            <span className="font-medium text-gray-700 dark:text-gray-300">{label}</span>
            <span className="px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-sm">
                {value}
            </span>
        </div>
    );

    return (
        <Card className="w-full shadow-md rounded-xl border border-gray-200 dark:border-gray-800">
            <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold">Order Details</CardTitle>
                <CardDescription className="text-sm">
                    Detailed summary of your product order
                </CardDescription>
            </CardHeader>

            <CardContent>
                <div className="space-y-4">

                    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                        <h3 className="text-base font-semibold mb-3">Product Information</h3>
                        <div className="space-y-2">
                            <Row label="Product Name" value={name} />
                            <Row label="Actual Unit Price" value={formatPrice(productPrice)} />
                        </div>
                    </div>

                    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                        <h3 className="text-base font-semibold mb-3">Order Summary</h3>
                        <div className="space-y-2">
                            {negotiationPrice && (
                                <Row label="Negotiated Price" value={formatPrice(negotiationPrice)} />
                            )}
                            <Row label="Price per Unit" value={formatPrice(price)} />
                            <Row label="Quantity" value={quantity} />
                            <Row label="Total Price" value={formatPrice(totalPrice)} />
                            <Row label="Commission To Admin" value={formatPrice(commissionAmount)} />
                        </div>
                    </div>

                </div>
            </CardContent>
            <CardFooter>
                <ProductMediaModal media={productSnapshot.media} trigger={<Button size="sm" className="cursor-pointer" variant='outline'>View Product Media</Button>} />
            </CardFooter>
        </Card>
    );
}
