'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FilterCard } from '@/components/recharge/filter-card'
import { RechargeTableContent } from '@/components/recharge/recharge-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { getRechargesWithFilters } from '@/lib/api/shop-owner/recharge'
import { RechargeWithPaginationSchema } from '@/lib/schema/api-response/recharge'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Loader } from '@/components/loader'


export function RechargeTable() {
    const [recharges, setRecharges] = useState<RechargeWithPaginationSchema | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<RechargeStatusEnum | 'ALL'>('ALL')
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL')
    const [loading, setLoading] = useState(true)
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: string) => {
        setStatusFilter(value as RechargeStatusEnum | 'ALL')
    }, [])

    const handleDateChange = useCallback((value: string) => {
        setDateFilter(value as DayEnum | 'ALL')
    }, [])

    const fetchRecharges = useCallback(async (page: number = 1) => {
        setLoading(true)
        const response = await getRechargesWithFilters({
            identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
            status: statusFilter === 'ALL' ? undefined : statusFilter,
            days: dateFilter === 'ALL' ? undefined : dateFilter,
            page: page.toString(),
            limit: recharges?.pagination?.limit ? recharges.pagination.limit.toString() : '10'
        })
        if (response.status === 'success') {
            setRecharges(response.data)
        } else {
            toast.error(response.message || 'Failed to fetch recharges')
            if (response.statusCode === 404) {
                setRecharges(prev => {
                    if (prev) {
                        return {
                            recharges: [],
                            pagination: {
                                ...prev.pagination,
                                totalItems: 0
                            }
                        }
                    }
                    return null
                })
            }
        }
        setLoading(false)
    }, [debouncedSearchTerm, statusFilter, dateFilter, recharges?.pagination.limit])

    const onPageChange = useCallback((page: number) => {
        fetchRecharges(page)
    }, [fetchRecharges])

    useEffect(() => {
        fetchRecharges()
    }, [fetchRecharges])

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
                    <CardTitle>Total Recharges({recharges?.pagination.totalItems || 0})</CardTitle>
                    <CardDescription>
                        View and manage all recharge transactions.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loading ? (
                        <Loader />
                    ) : recharges && recharges.recharges.length > 0 ? (
                        <>
                            <RechargeTableContent recharges={recharges.recharges} />
                            <PaginationComponent
                                pageDetails={recharges.pagination}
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