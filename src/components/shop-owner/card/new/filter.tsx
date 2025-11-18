"use client";
import { FilterCard } from "@/components/recharge/filter-card";
import {User } from 'lucide-react';
import {api} from '@/trpc/react';

interface Filter {
    onUserChange: (userId: string) => void;
    userId: string;
}
export function Filter({ onUserChange, userId }: Filter) {

    const {data} = api.common.card.getUsersWithoutActiveCardIdAndName.useQuery();


    return (
        <FilterCard
            title="select user"
            showSearch={false}
            showDateFilter={false}
            showStatusFilter={false}
            customFilters={[
                {
                    value: userId,
                    onChange: onUserChange,
                    placeholder: "Select a user",
                    icon: User,
                    options: data ? data.map(user => ({ value: user.id, label: user.name })) : []
                }
            ]}
            onSearchChange={() => { }}
            searchTerm=""
            showClearButton={false}
        />
    )
}
