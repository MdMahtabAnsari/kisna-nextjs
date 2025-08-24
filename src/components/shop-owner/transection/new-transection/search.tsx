"use client";
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { CreditCard } from 'lucide-react'
import { useState } from 'react'

interface CustomerCardSearchProps {
    cardNumber: string
    onCardNumberChange: (value: string) => void
    title?: string,
    placeholder?: string
    children?: React.ReactNode
}

export const CustomerCardSearch: React.FC<CustomerCardSearchProps> = ({
    cardNumber,
    onCardNumberChange,
    title = 'Search Customer Card',
    placeholder = 'Enter card number',
    children
}) => {

    const [cardNo, setCardNo] = useState(cardNumber)

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex space-x-2">
                        <Input
                            placeholder={placeholder}
                            value={cardNo}
                            onChange={(e) => setCardNo(e.target.value)}
                            className="flex-1"
                        />
                        <Button
                            onClick={() => onCardNumberChange(cardNo)}
                            className='cursor-pointer'
                        >
                           Search
                        </Button>
                    </div>
                </div>
                <div className="mt-4">
                    {children}
                </div>
            </CardContent>
        </Card>
    )
}