"use client"
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState, useEffect,useCallback } from "react";
import { getDummyCards } from "@/lib/api/shop-owner/card";
import { toast } from "sonner";

type CardSearchProps = {
    searchTerm: string;
    onSearchTermChange: (term: string) => void;
};

export const CardSearch: React.FC<CardSearchProps> = ({
    searchTerm,
    onSearchTermChange,
}) => {
    const [cardNo, setCardNo] = useState<string>(searchTerm);
    const [cards, setCards] = useState<{ cardNumber: string }[] | null>([]);
    const fetchDummyCards = useCallback(async () => {
        const response = await getDummyCards();
        if (response.status === "success") {
            setCards(response.data);
        }
        else {
            toast.error(response.message || 'Failed to fetch dummy cards');
        }

    }, [setCards]);

    useEffect(() => {
        setCardNo(searchTerm);
    }, [searchTerm]);

    useEffect(() => {
        fetchDummyCards();
    }, [fetchDummyCards]);
    return (<Card>
        <CardHeader>
            <CardTitle className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                Find Card
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
                <div>
                    <Label htmlFor="cardSearch">Card Number</Label>
                    <div className="flex space-x-2">
                        <Input
                            id="cardSearch"
                            value={cardNo}
                            onChange={(e) => setCardNo(e.target.value)}
                            placeholder="Enter card number"
                        />
                        <Button
                            onClick={() => onSearchTermChange(cardNo)}
                        >
                            Search
                        </Button>
                    </div>
                </div>

                <div className="text-center text-sm text-gray-500">
                    <p>Demo Card Numbers to try:</p>
                    <div className="mt-2 flex flex-wrap gap-2 justify-center">
                        {cards && cards.length > 0 && cards.map(card => (
                            <Button
                                variant="outline"
                                key={card.cardNumber}
                                onClick={() => {
                                    setCardNo(card.cardNumber)
                                }}
                                className="text-blue-600 hover:underline px-2 py-1 border rounded"
                            >
                                {card.cardNumber}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </CardContent>
    </Card>
    )
}