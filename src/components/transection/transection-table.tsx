'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TransectionFilterCard } from '@/components/transection/transection-filter-card'
import { TransectionTableContent } from '@/components/transection/transection-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { getFilteredTransactions } from '@/lib/api/transection'
import { TransectionWithPaginationSchema } from '@/lib/schema/api-response/transection'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Loader } from '@/components/loader'
import { useTransactionModalStore } from '@/stores/transection-modal'
import { TransectionModal } from '@/components/transection/transection-modal'

export function TransectionTable() {
    const [transections, setTransections] = useState<TransectionWithPaginationSchema | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<RechargeStatusEnum | 'ALL'>('ALL')
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL')
    const [shopFilter, setShopFilter] = useState<string | 'ALL'>('ALL')
    const [transectionModalData, setTransectionModalData] = useState<TransectionWithPaginationSchema['transections'][number] | null>(null)
    const [loadingActions,] = useState<Record<string, 'refund'>>({})
    const [loading, setLoading] = useState(true)
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const onOpen = useTransactionModalStore((state) => state.onOpen)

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

    const handleShopChange = useCallback((value: string) => {
        setShopFilter(value as string | 'ALL')
    }, [])

    const onViewDetails = useCallback((transection: TransectionWithPaginationSchema['transections'][number]) => {
        setTransectionModalData(transection)
        onOpen()
    }, [onOpen])

    const fetchTransections = useCallback(async (page: number = 1) => {
        setLoading(true)
        const response = await getFilteredTransactions({
            identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
            status: statusFilter === 'ALL' ? undefined : statusFilter,
            days: dateFilter === 'ALL' ? undefined : dateFilter,
            shopId: shopFilter === 'ALL' ? undefined : shopFilter,
            page: page.toString(),
            limit: transections?.pagination?.limit ? transections.pagination.limit.toString() : '10'
        })
        if (response.status === 'success') {
            setTransections(response.data)
        } else {
            toast.error(response.message || 'Failed to fetch recharges')
            if (response.statusCode === 404) {
                setTransections(prev => {
                    if (prev) {
                        return {
                            transections: [],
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
    }, [debouncedSearchTerm, statusFilter, dateFilter, shopFilter, transections?.pagination?.limit])

    const onPageChange = useCallback((page: number) => {
        fetchTransections(page)
    }, [fetchTransections])

    useEffect(() => {
        fetchTransections()
    }, [fetchTransections])

    return (
        <>
            <TransectionFilterCard
                searchTerm={searchTerm}
                status={statusFilter}
                day={dateFilter}
                shopId={shopFilter}
                onSearchTermChange={handleSearchChange}
                onStatusChange={handleStatusChange}
                onDayChange={handleDateChange}
                onShopChange={handleShopChange}
            />
            <Card>
                <CardHeader>
                    <CardTitle>Total Transections({transections?.pagination.totalItems || 0})</CardTitle>
                    <CardDescription>
                        View and manage all transections.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {loading ? (
                        <Loader />
                    ) : transections && transections.transections.length > 0 ? (
                        <>
                            <TransectionTableContent
                                transactions={transections.transections}
                                onViewDetails={onViewDetails}
                                loadingActions={loadingActions}
                                onRefund={() => { }}
                                showRefundButton={true}
                            />
                            <PaginationComponent
                                pageDetails={transections.pagination}
                                onPageChange={onPageChange}
                            />
                        </>
                    ) : (
                        <EmptyState message="No recharge transactions found." />
                    )}
                    {
                        transectionModalData && (
                            <TransectionModal
                                transection={transectionModalData}
                                onRefund={() => { }}
                                showRefundButton={true}
                            />
                        )
                    }
                </CardContent>
            </Card>
        </>
    )
}
