
'use client'
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CardFilterCard } from '@/components/shop-owner/card/filter-card'
import { CardsTableContent } from '@/components/shop-owner/card/card-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { CardStatusEnum } from '@/lib/schema/card'
import { useDebounceCallback } from 'usehooks-ts'
import { Loader } from '@/components/loader'
import { api } from '@/trpc/react';


export function CardTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<CardStatusEnum | 'ALL'>('ALL')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState(1);
    const [limit,] = useState(10);
    const { data, isPending, error } = api.shopOwner.card.filteredCards.useQuery({
        identifier: debouncedSearchTerm == '' ? undefined : debouncedSearchTerm,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        page: page.toString(),
        limit: limit.toString()
    });

    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1);
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: string) => {
        setStatusFilter(value as CardStatusEnum | 'ALL')
        setPage(1);
    }, [])


    const onPageChange = useCallback((page: number) => {
        setPage(page);
    }, [setPage])




    return (
        <>
            <CardFilterCard
                status={statusFilter}
                onStatusChange={handleStatusChange}
                searchTerm={searchTerm}
                onSearchTermChange={handleSearchChange}
            />
            <Card>
                <CardHeader>
                    <CardTitle>All Cards ({data?.pagination?.totalItems || 0})</CardTitle>
                    <CardDescription>
                        List of all cards with their details and current status
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">

                    {isPending ? (
                        <Loader />
                    ) : !data || data.cards.length === 0 ? (
                        <EmptyState />
                    ) : error ? (
                        <div className="text-red-600">Error loading cards: {error.message}</div>
                    ) : (
                        <>
                            <CardsTableContent
                                cards={data.cards}
                            />

                            <PaginationComponent
                                pageDetails={data.pagination}
                                onPageChange={onPageChange}
                            />
                        </>
                    )}
                </CardContent>
            </Card>
        </>
    )
}
