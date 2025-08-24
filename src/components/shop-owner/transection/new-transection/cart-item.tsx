import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";
import { CartItem } from "@/components/shop-owner/transection/new-transection/summary";

interface CartItemsProps {
    cart: CartItem[];
    updateQuantity: (name: string, change: number) => void;
    removeFromCart: (name: string) => void;
}

export function CartItems({ cart, updateQuantity, removeFromCart }: CartItemsProps) {
    if (cart.length === 0) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Cart Items ({cart.length})</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {cart.map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex-1">
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-gray-600">₹{parseFloat(item.price).toFixed(2)} each</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => updateQuantity(item.name, -1)}
                                    disabled={item.quantity <= 1}
                                >
                                    <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-8 text-center">{item.quantity}</span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => updateQuantity(item.name, 1)}
                                >
                                    <Plus className="h-3 w-3" />
                                </Button>
                                <span className="w-20 text-right font-medium">
                                    ₹{(parseFloat(item.price) * item.quantity).toFixed(2)}
                                </span>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeFromCart(item.name)}
                                >
                                    <X className="h-4 w-4 text-red-500" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}