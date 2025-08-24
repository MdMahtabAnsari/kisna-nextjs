"use client";
import { FilterCard } from "@/components/recharge/filter-card";
import { getAllActiveShopsWithIdAndName } from "@/lib/api/shop";
import { useEffect, useState } from "react";
import { getUsersWithoutActiveCard } from "@/lib/api/user";
import { toast } from "sonner";
import { Building, User } from 'lucide-react';

interface Filter {
    onShopChange: (shopId: string) => void;
    onUserChange: (userId: string) => void;
    userId: string;
    shopId: string;
}
export function Filter({ onShopChange, onUserChange, userId, shopId }: Filter) {
    const [shops, setShops] = useState<{ id: string; name: string }[] | null>(null);
    const [users, setUsers] = useState<{ id: string; name: string }[] | null>(null);

    const fetchDetails = async () => {
        const [shopsData, usersData] = await Promise.all([
            getAllActiveShopsWithIdAndName(),
            getUsersWithoutActiveCard()
        ]);
        if (shopsData.status === "success") {
            setShops(shopsData.data.shops);
        }
        else {
            toast.error(shopsData.message);
        }
        if (usersData.status === "success") {
            setUsers(usersData.data);
        }
        else {
            toast.error(usersData.message);
        }
    };

    useEffect(() => {
        fetchDetails();
    }, []);

    return (
        <FilterCard
            title="select user and shop"
            showSearch={false}
            showDateFilter={false}
            showStatusFilter={false}
            customFilters={[
                {
                    value: shopId,
                    onChange: onShopChange,
                    placeholder: "Select a shop",
                    icon: Building,
                    options:shops!==null? shops.map(shop => ({ value: shop.id, label: shop.name })) : []
                },
                {
                    value: userId,
                    onChange: onUserChange,
                    placeholder: "Select a user",
                    icon: User,
                    options: users!==null ? users.map(user => ({ value: user.id, label: user.name })) : []
                }
            ]}
            onSearchChange={() => { }}
            searchTerm=""
            showClearButton={false}
        />
    )
}
