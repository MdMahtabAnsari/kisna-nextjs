'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CardFilters } from '@/components/card/card-filter'
import { CardsTableContent } from '@/components/card/card-table-content'
import { EmptyState } from './empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { CardStatusEnum } from '@/lib/schema/card'
import { useDebounceCallback } from 'usehooks-ts'
import { Loader } from '@/components/loader'
import { api } from '@/trpc/react'


export function CardTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<CardStatusEnum | 'ALL'>('ALL')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState<number>(1);
    const [limit,] = useState(10);

    const { data, isPending} = api.admin.card.filterCards.useQuery({
        page: page.toString(),
        identifier: debouncedSearchTerm == '' ? undefined : debouncedSearchTerm,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        limit: limit.toString()
    })

    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: CardStatusEnum | 'ALL') => {
        setStatusFilter(value)
        setPage(1)
    }, [])

    const handleApproveCard = async (cardId: string, shouldBlock: boolean) => {
        console.log(cardId, shouldBlock)
    }


    const onPageChange = useCallback((page: number) => {
        setPage(page)
    }, [])




    return (
        <Card>
            <CardHeader>
                <CardTitle>All Cards ({data?.pagination?.totalItems || 0})</CardTitle>
                <CardDescription>
                    List of all cards with their details and current status
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <CardFilters
                    searchTerm={searchTerm}
                    statusFilter={statusFilter}
                    onSearchChange={handleSearchChange}
                    onStatusChange={handleStatusChange}
                />

                {isPending ? (
                    <Loader />
                ) : !data || data.cards.length === 0 ? (
                    <EmptyState />
                ) : (
                    <>
                        <CardsTableContent
                            cards={data.cards}
                            onApproveCard={handleApproveCard}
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
