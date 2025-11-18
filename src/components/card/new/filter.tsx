"use client";
import { FilterCard } from "@/components/recharge/filter-card";
import { Building, User } from 'lucide-react';
import {api} from '@/trpc/react'

interface Filter {
    onShopChange: (shopId: string) => void;
    onUserChange: (userId: string) => void;
    userId: string;
    shopId: string;
}
export function Filter({ onShopChange, onUserChange, userId, shopId }: Filter) {
   
    const { data: shopsData } = api.admin.shop.getRunningShopsIdAndName.useQuery();
    const { data: usersData } = api.common.card.getUsersWithoutActiveCardIdAndName.useQuery();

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
                    options: shopsData  ? shopsData.map(shop => ({ value: shop.id, label: shop.name })) : []
                },
                {
                    value: userId,
                    onChange: onUserChange,
                    placeholder: "Select a user",
                    icon: User,
                    options: usersData  ? usersData.map(user => ({ value: user.id, label: user.name })) : []
                }
            ]}
            onSearchChange={() => { }}
            searchTerm=""
            showClearButton={false}
        />
    )
}
