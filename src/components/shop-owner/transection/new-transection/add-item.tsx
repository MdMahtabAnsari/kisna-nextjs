import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus } from "lucide-react";
import { useState } from "react";

export interface Item {
    name: string;
    price: string;
}

interface AddItemCardProps {
    onAddItem: (item: Item) => void;
}

export function AddItemCard({ onAddItem }: AddItemCardProps) {
    const [newItem, setNewItem] = useState<Item>({ name: '', price: '' });

    const handleAddItem = () => {
        // Validate name
        if (!newItem.name.trim()) {
            return;
        }

        // Validate price - check if it's a valid number and greater than 0
        const priceNum = parseFloat(newItem.price);
        if (isNaN(priceNum) || priceNum <= 0) {
            return;
        }

        onAddItem(newItem);
        setNewItem({ name: '', price: '' });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add Items
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <Label htmlFor="item-name">Item Name</Label>
                        <Input
                            id="item-name"
                            placeholder="Enter item name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <Label htmlFor="item-price">Price (₹)</Label>
                        <div className="flex space-x-2">
                            <Input
                                id="item-price"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={newItem.price}
                                onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                            />
                            <Button onClick={handleAddItem}>
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}