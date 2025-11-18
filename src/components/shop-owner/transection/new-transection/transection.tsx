"use client";
import { CustomerCardSearch } from "@/components/shop-owner/transection/new-transection/search";
import { QuickAdd } from "@/components/shop-owner/transection/new-transection/quick-add";
import { CartItems } from "@/components/shop-owner/transection/new-transection/cart-item";
import { AddItemCard, Item } from "@/components/shop-owner/transection/new-transection/add-item";
import { TransactionSummary, CartItem } from "@/components/shop-owner/transection/new-transection/summary";
import { CustomerInfoCard, CustomerInfoCardSkeleton } from "@/components/shop-owner/transection/new-transection/customer-information-card";
import { useState } from "react";
import { toast } from 'sonner';
import { cardNo as cardNoSchema } from "@/lib/schema/card";
import { api } from "@/trpc/react";

export function Transaction() {
    const [cardNo, setCardNo] = useState<string | null>('');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);

    const { data } = api.shopOwner.card.getCardInformation.useQuery(cardNo || '', {
        enabled: cardNoSchema.safeParse(cardNo).success
    })
    const createTransactionMutation = api.shopOwner.transaction.createTransaction.useMutation();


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
        if (!cardNo || cardNo.trim() === '') {
            toast.error('Please enter a valid card number');
            return;
        }


        try {
            setIsProcessing(true);
            await createTransactionMutation.mutateAsync({ cart, cardNo });
            setCart([]);
            setCardNo(null);
            toast.success('Transaction processed successfully');
        } catch (error) {
            const message = error instanceof Error ? error.message : 'An error occurred while processing the transaction';
            toast.error(message);
        } finally {
            setIsProcessing(false);
        }
    };

    const removeFromCart = (name: string) => {
        setCart((prev) => prev.filter((item) => item.name !== name));
    }

    const onCardNoChange = (value: string) => {
        setCardNo(value);
    };

    return (
        <>
            <div className="lg:col-span-2 space-y-6">
                <CustomerCardSearch cardNumber={cardNo || ''} onCardNumberChange={onCardNoChange} >
                    {
                        cardNo && data && (
                            <CustomerInfoCard customer={data.card} />
                        )
                    }
                    {
                        cardNo && !data && (
                            <CustomerInfoCardSkeleton />
                        )
                    }
                </CustomerCardSearch>
                {
                    data && data.card.status === 'ACTIVE' && (
                        <AddItemCard onAddItem={onAddItems} />
                    )
                }
                {
                    cart.length > 0 && data && data.card.status === 'ACTIVE' && (
                        <CartItems cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />
                    )
                }
            </div>
            <div >
                {
                    data && data.card.status === 'ACTIVE' && (
                        <TransactionSummary
                            cart={cart}
                            customer={data.card}
                            onProcessTransaction={onProcessTransection}
                            isProcessing={isProcessing}
                        />

                    )
                }
                {
                    data && data.card.status === 'ACTIVE' && (
                        <QuickAdd onAddToCart={onAddItems} />
                    )
                }
            </div>
        </>
    )
}
