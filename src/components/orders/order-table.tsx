"use client";
import { OrderTableContent } from "./order-table-content";
import { EmptyState } from "../card/empty-state";
import { OrderFilterCard } from "./order-filter";
import { DayEnum } from "@/lib/schema/day";
import { OrderStatusName } from "@/generated/prisma/client";
import { useState, useEffect } from "react";
import { useDebounceCallback } from "usehooks-ts";
import { PaginationComponent } from "../page/pagination";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader } from '@/components/loader'
import { api } from "@/trpc/react";

export function OrderTable() {
    const [status, setStatus] = useState<OrderStatusName | 'ALL'>('ALL');
    const [day, setDay] = useState<DayEnum | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState<string>('1');
    const [limit] = useState<string>('10');

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const { data, isPending } = api.user.order.filteredOrders.useQuery({
        status: status === 'ALL' ? undefined : status,
        days: day === 'ALL' ? undefined : day,
        indentifier: debouncedSearchTerm,
        page: page,
        limit: limit
    })

    const onStatusChange = (newStatus: string) => {
        setStatus(newStatus as OrderStatusName | 'ALL');
        setPage('1'); // Reset to first page on filter change
    }

    const onDayChange = (newDay: string) => {
        setDay(newDay as DayEnum | 'ALL');
        setPage('1'); // Reset to first page on filter change
    }
    const onPageChange = (newPage: number) => {
        setPage(newPage.toString());
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>All Orders ({data?.pagination?.totalItems || 0})</CardTitle>
                <CardDescription>
                    List of all orders with their details and current status
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <OrderFilterCard
                    searchTerm={searchTerm}
                    day={day}
                    status={status}
                    onSearchTermChange={setSearchTerm}
                    onDayChange={onDayChange}
                    onStatusChange={onStatusChange}
                />

                {isPending ? (
                    <Loader />
                ) : !data || data.orders.length === 0 ? (
                    <EmptyState />
                ) : (
                    <>
                        <OrderTableContent
                            orders={data.orders}
                        />

                        <PaginationComponent
                            pageDetails={data.pagination}
                            onPageChange={onPageChange}
                        />
                    </>
                )}
            </CardContent>
        </Card>
    )
}
