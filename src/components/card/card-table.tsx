
'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CardFilters } from '@/components/card/card-filter'
import { CardsTableContent } from '@/components/card/card-table-content'
import { EmptyState } from './empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { getCardsWithFilters } from '@/lib/api/card'
import { CardSchemaWithPagination } from '@/lib/schema/api-response/card'
import { CardStatusEnum } from '@/lib/schema/card'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Loader } from '@/components/loader'


export function CardTable() {
    const [cards, setCards] = useState<CardSchemaWithPagination | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<CardStatusEnum | 'ALL'>('ALL')
    const [loading, setLoading] = useState(true)
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: CardStatusEnum | 'ALL') => {
        setStatusFilter(value)
    }, [])

    const handleApproveCard = async (cardId: string, shouldBlock: boolean) => {
        console.log(cardId, shouldBlock)
    }

    const fetchCards = useCallback(async (page: number = 1) => {
        setLoading(true)
        const response = await getCardsWithFilters({
            identifier: debouncedSearchTerm == '' ? undefined : debouncedSearchTerm,
            status: statusFilter === 'ALL' ? undefined : statusFilter,
            page: page.toString(),
            limit: cards?.pagination?.limit ? cards.pagination.limit.toString() : '10'
        })
        if (response.status === 'success') {
            setCards(response.data)
        }
        else {
            toast.error(response.message || 'Failed to fetch cards')
            if (response.statusCode === 404) {
                setCards(prev => {
                    if (prev) {
                        return {
                            cards: [],
                            pagination: {
                                ...prev.pagination,
                                totalItems: 0
                            }
                        };
                    }
                    return null;
                });
            }
        }

        setLoading(false)
    }, [cards?.pagination.limit, debouncedSearchTerm, statusFilter])

    const onPageChange = useCallback((page: number) => {
        fetchCards(page)
    }, [fetchCards])


    useEffect(() => {
        fetchCards()
    }, [fetchCards])



    return (
        <Card>
            <CardHeader>
                <CardTitle>All Cards ({cards?.pagination?.totalItems || 0})</CardTitle>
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

                {loading ? (
                    <Loader />
                ) : !cards || cards.cards.length === 0 ? (
                    <EmptyState />
                ) : (
                    <>
                        <CardsTableContent
                            cards={cards.cards}
                            onApproveCard={handleApproveCard}
                        />

                        <PaginationComponent
                            pageDetails={cards.pagination}
                            onPageChange={onPageChange}
                        />
                    </>
                )}
            </CardContent>
        </Card>
    )
}
