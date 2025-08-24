"use client"
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { getDummyCards } from '@/lib/api/card';
import { toast } from 'sonner'

interface CardSearchProps {
    searchCardNumber: string;
    searchCard: (cardNo: string) => void;
}

export const CardSearch: React.FC<CardSearchProps> = ({
    searchCardNumber,
    searchCard,
}) => {
    const [cardNo, setCardNo] = useState(searchCardNumber);
    const [cards, setCards] = useState<{ cardNumber: string }[] | null>([]);
    const fetchDummyCards = async () => {
        const response = await getDummyCards();
        if (response.status === "success") {
            setCards(response.data);
        }
        else {
            toast.error(response.message || 'Failed to fetch dummy cards');
        }

    }

    useEffect(() => {
        fetchDummyCards();
    }, []);

    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Search className="h-5 w-5 mr-2" />
                    Search Card
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3 sm:flex-row sm:space-x-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Enter card number"
                            value={cardNo}
                            onChange={(e) => setCardNo(e.target.value)}
                        />
                    </div>
                    <Button
                        onClick={() => searchCard(cardNo)}
                        className="w-full sm:w-auto"
                    >
                        Search
                    </Button>
                </div>
                <div className="mt-4 text-center text-sm text-gray-500">
                    <p>Demo Card Numbers to try:</p>
                    <div className="mt-2 flex flex-wrap justify-center gap-2">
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
            </CardContent>
        </Card>)
}
