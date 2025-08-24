"use client";
import { CustomerCardSearch } from "@/components/shop-owner/transection/new-transection/search";
import { QuickAdd } from "@/components/shop-owner/transection/new-transection/quick-add";
import { CartItems } from "@/components/shop-owner/transection/new-transection/cart-item";
import { AddItemCard, Item } from "@/components/shop-owner/transection/new-transection/add-item";
import { TransactionSummary, CartItem } from "@/components/shop-owner/transection/new-transection/summary";
import { CustomerInfoCard, CustomerInfoCardSkeleton } from "@/components/shop-owner/transection/new-transection/customer-information-card";
import { getCardInformation } from "@/lib/api/shop-owner/card";
import { Information } from '@/lib/schema/api-response/card';
import { useState, useEffect, useCallback } from "react";
import { toast } from 'sonner';
import { createTransection } from "@/lib/api/shop-owner/transection";

export function Transaction() {
    const [cardInfo, setCardInfo] = useState<Information | null>(null);
    const [cardNo, setCardNo] = useState<string | null>('');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);

    const onAddItems = (item: Item) => {
        const existingItem = cart.find((cartItem) => cartItem.name === item.name);
        if (existingItem) {
            setCart((prev) =>
                prev.map((cartItem) =>
                    cartItem.name === item.name && cartItem.price === item.price
                        ? { ...cartItem, quantity: cartItem.quantity + 1 }
                        : cartItem
                )
            );
        } else {
            const newCartItem: CartItem = {
                name: item.name,
                price: item.price,
                quantity: 1
            };
            setCart((prev) => [...prev, newCartItem]);
        }
    };

    const updateQuantity = (name: string, change: number) => {
        setCart((prev) =>
            prev.map((item) =>
                item.name === name ? { ...item, quantity: item.quantity + change } : item
            )
        );
    };
    const onProcessTransection = async () => {
        if(!cardNo || cardNo.trim() === '') {
            return toast.error('Please enter a valid card number');
            return;
        }

        setIsProcessing(true);
        const result = await createTransection({ cart, cardNo });
        if (result.status === 'success') {
            toast.success('Transaction processed successfully');
            setCart([]);
            setCardNo(null);
            setCardInfo(null);
        } else {
            toast.error(result.message || 'Failed to process transaction');
        }
        setIsProcessing(false);
    };

    const removeFromCart = (name: string) => {
        setCart((prev) => prev.filter((item) => item.name !== name));
    }

    const onCardNoChange = (value: string) => {
        setCardNo(value);
    };
    const fetchCard = useCallback(async () => {
        if (!cardNo || cardNo.trim() === '') {
            return;
        }
        setCardInfo(null);
        const info = await getCardInformation(cardNo);
        if (info.status === 'success') {
            setCardInfo(info.data);
        }
        else {
            toast.error(info.message || 'Failed to fetch card information');
        }
    }, [cardNo]);

    useEffect(() => {
        fetchCard();
    }, [fetchCard]);

    return (
        <>
            <div className="lg:col-span-2 space-y-6">
                <CustomerCardSearch cardNumber={cardNo || ''} onCardNumberChange={onCardNoChange} >
                    {
                        cardNo && cardInfo && (
                            <CustomerInfoCard customer={cardInfo} />
                        )
                    }
                    {
                        cardNo && !cardInfo && (
                            <CustomerInfoCardSkeleton />
                        )
                    }
                </CustomerCardSearch>
                {
                    cardInfo && cardInfo.status === 'ACTIVE' && (
                        <AddItemCard onAddItem={onAddItems} />
                    )
                }
                {
                    cart.length > 0 && cardInfo && cardInfo.status === 'ACTIVE' && (
                        <CartItems cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
                    )
                }
            </div>
            <div >
                {
                    cardInfo && cardInfo.status === 'ACTIVE' && (
                        <TransactionSummary
                            cart={cart}
                            customer={cardInfo}
                            onProcessTransaction={onProcessTransection}
                            isProcessing={isProcessing}
                        />

                    )
                }
                {
                    cardInfo && cardInfo.status === 'ACTIVE' && (
                        <QuickAdd onAddToCart={onAddItems} />
                    )
                }
            </div>
        </>
    )
}
