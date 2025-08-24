"use client";
import { FilterCard } from "@/components/recharge/filter-card";
import { useEffect, useState } from "react";
import { getUsersWithoutActiveCard } from "@/lib/api/user";
import { toast } from "sonner";
import {User } from 'lucide-react';

interface Filter {
    onUserChange: (userId: string) => void;
    userId: string;
}
export function Filter({ onUserChange, userId }: Filter) {
    const [users, setUsers] = useState<{ id: string; name: string }[] | null>(null);

    const fetchDetails = async () => {
        const usersData = await getUsersWithoutActiveCard()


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
                    options: users !== null ? users.map(user => ({ value: user.id, label: user.name })) : []
                }
            ]}
            onSearchChange={() => { }}
            searchTerm=""
            showClearButton={false}
        />
    )
}
