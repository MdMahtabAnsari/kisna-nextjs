import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { Card, CardHeader, CardTitle, CardDescription,CardContent } from '@/components/ui/card';

interface AddressDetailsProps {
    order: OrderRouterOutputs["getOrderById"];
}

export function AddressDetails({ order }: AddressDetailsProps) {
    const { productSnapshot,addressSnapshot } = order;
    const { address,phone,alternatePhone,city,state,country,zipCode} = productSnapshot.pickupAddress
    const {address: shippingAddress,phone: shippingPhone,alternatePhone: shippingAlternatePhone,city: shippingCity,state: shippingState,country: shippingCountry,zipCode: shippingZipCode} = addressSnapshot;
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
                <CardTitle className="text-xl font-semibold">Address Details</CardTitle>
                <CardDescription className="text-sm">
                    Detailed summary of your address information
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                        <h3 className="text-base font-semibold mb-3">Pickup Address</h3>
                        <div className="space-y-2">
                            <Row label="Address" value={address} />
                            <Row label="City" value={city} />
                            <Row label="State" value={state} />
                            <Row label="Country" value={country} />
                            <Row label="Zip Code" value={zipCode} />
                            <Row label="Phone" value={phone} />
                            {
                                alternatePhone && <Row label="Alternate Phone" value={alternatePhone} />
                            }
                        </div>
                    </div>
                    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                        <h3 className="text-base font-semibold mb-3">Shipping Address</h3>
                        <div className="space-y-2">
                            <Row label="Address" value={shippingAddress} />
                            <Row label="City" value={shippingCity} />
                            <Row label="State" value={shippingState} />
                            <Row label="Country" value={shippingCountry} />
                            <Row label="Zip Code" value={shippingZipCode} />
                            <Row label="Phone" value={shippingPhone} />
                            {
                                shippingAlternatePhone && <Row label="Alternate Phone" value={shippingAlternatePhone} />
                            }
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}




