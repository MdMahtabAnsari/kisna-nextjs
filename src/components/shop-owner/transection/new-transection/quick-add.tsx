import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CartItem } from "./summary";
import { Item } from "./add-item";


interface QuickAddProps {
    quickItems?: Item[];
    onAddToCart: (item: Item) => void;
}

const defaultQuickItems: Item[] = [
    { name: 'Coffee', price: '50' },
    { name: 'Snacks', price: '30' },
    { name: 'Water Bottle', price: '20' },
    { name: 'Newspaper', price: '5' }
];

export function QuickAdd({
    quickItems = defaultQuickItems,
    onAddToCart
}: QuickAddProps) {

    const handleQuickAdd = (item: Item) => {
        const cartItem: CartItem = {
            name: item.name,
            price: item.price,
            quantity: 1
        };
        onAddToCart(cartItem);
    };

    return (
        <Card className="mt-6">
            <CardHeader>
                <CardTitle>Quick Add</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-2">
                    {quickItems.map((item, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuickAdd(item)}
                            className="text-left justify-start"
                        >
                            <div className="flex flex-col items-start">
                                <span className="font-medium">{item.name}</span>
                                <span className="text-xs text-gray-500">₹{item.price}</span>
                            </div>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}