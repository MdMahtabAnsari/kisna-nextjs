'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FilterCard } from '@/components/recharge/filter-card'
import { RechargeTableContent } from '@/components/recharge/recharge-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { useDebounceCallback } from 'usehooks-ts'
import { Loader } from '@/components/loader'
import { api } from "@/trpc/react";


export function RechargeTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<RechargeStatusEnum | 'ALL'>('ALL')
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState(1)
    const [limit,] = useState(10)

    const { data, isPending, error } = api.shopOwner.recharge.filteredRecharges.useQuery({
        identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        days: dateFilter === 'ALL' ? undefined : dateFilter,
        page: page.toString(),
        limit: limit.toString()
    })

    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: string) => {
        setStatusFilter(value as RechargeStatusEnum | 'ALL')
        setPage(1)
    }, [])

    const handleDateChange = useCallback((value: string) => {
        setDateFilter(value as DayEnum | 'ALL')
        setPage(1)
    }, [])


    const onPageChange = useCallback((page: number) => {
        setPage(page)
    }, [])

    return (
        <>
            <FilterCard
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
                dateFilter={dateFilter}
                onDateFilterChange={handleDateChange}
                statusFilter={statusFilter}
                onStatusFilterChange={handleStatusChange}
                statusOptions={[
                    { value: "ALL", label: "All Status" },
                    { value: "PENDING", label: "Pending" },
                    { value: "COMPLETED", label: "Completed" },
                    { value: "FAILED", label: "Failed" },
                    { value: "CANCELLED", label: "Cancelled" },
                    { value: "REFUNDED", label: "Refunded" }
                ]}
                showSearch={true}
                showDateFilter={true}
                showStatusFilter={true}
                showExportButton={true}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Total Recharges({data?.pagination.totalItems || 0})</CardTitle>
                    <CardDescription>
                        View and manage all recharge transactions.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isPending ? (
                        <Loader />
                    ) : error ? (
                        <div className="text-red-600">Error loading recharges.</div>
                    ) : data && data.recharges.length > 0 ? (
                        <>
                            <RechargeTableContent recharges={data.recharges} />
                            <PaginationComponent
                                pageDetails={data.pagination}
                                onPageChange={onPageChange}
                            />
                        </>
                    ) : (
                        <EmptyState message="No recharge transactions found." />
                    )}
                </CardContent>
            </Card>
        </>
    )
}