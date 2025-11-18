'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TransectionFilterCard } from '@/components/transection/transection-filter-card'
import { TransectionTableContent } from '@/components/transection/transection-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { useDebounceCallback } from 'usehooks-ts'
import { Loader } from '@/components/loader'
import { useTransactionModalStore } from '@/stores/transection-modal'
import { TransectionModal } from '@/components/transection/transection-modal'
import { api } from '@/trpc/react'
import { TransactionRouterOutput } from '@/server/api/routers/admin/transaction'

export function TransectionTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<RechargeStatusEnum | 'ALL'>('ALL')
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL')
    const [shopFilter, setShopFilter] = useState<string | 'ALL'>('ALL')
    const [transectionModalData, setTransectionModalData] = useState<TransactionRouterOutput['filteredTransactions']['transactions'][number] | null>(null)
    const [loadingActions,] = useState<Record<string, 'refund'>>({})
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const onOpen = useTransactionModalStore((state) => state.onOpen)
    const [page, setPage] = useState(1);
    const [limit,] = useState(10);

    const { data, isPending, error } = api.admin.transaction.filteredTransactions.useQuery({
        identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        days: dateFilter === 'ALL' ? undefined : dateFilter,
        shopId: shopFilter === 'ALL' ? undefined : shopFilter,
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

    const handleShopChange = useCallback((value: string) => {
        setShopFilter(value as string | 'ALL')
        setPage(1)
    }, [])

    const onViewDetails = useCallback((transection: TransactionRouterOutput['filteredTransactions']['transactions'][number]) => {
        setTransectionModalData(transection)
        onOpen()
    }, [onOpen])


    const onPageChange = useCallback((page: number) => {
        setPage(page)
    }, [])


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
                    <CardTitle>Total Transections({data?.pagination.totalItems || 0})</CardTitle>
                    <CardDescription>
                        View and manage all transections.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {isPending ? (
                        <Loader />
                    ) : error ? (
                        <div className="text-center text-red-600">
                            Failed to load transections. Please try again.
                        </div>
                    ) : data?.transactions && data?.transactions.length > 0 ? (
                        <>
                            <TransectionTableContent
                                transactions={data.transactions}
                                onViewDetails={onViewDetails}
                                loadingActions={loadingActions}
                                onRefund={() => { }}
                                showRefundButton={true}
                            />
                            <PaginationComponent
                                pageDetails={data.pagination}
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
