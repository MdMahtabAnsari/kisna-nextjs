"use client";
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { Loader } from '@/components/loader'
import { ShopTableContent } from '@/components/billing/shop/shop-table-content';
import { DayEnum } from '@/lib/schema/day';
import { useDebounceCallback } from 'usehooks-ts';
import { ShopFilter } from '@/components/billing/shop/filter';
import { Store } from 'lucide-react';
import { Stats } from "@/components/billing/shop/stats";
import {api} from '@/trpc/react';

export function ShopTransactionTable({ shopId }: { shopId: string | undefined }) {
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState(1);
    const [limit,] = useState(10);
    const {data,isPending,error} = api.admin.billing.filteredTransactions.useQuery({
        shopId: shopId || '',
        days: dateFilter === 'ALL' ? undefined : dateFilter,
        identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
        page: page.toString(),
        limit: limit.toString()
    },{
        enabled: !!shopId
    });

    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1)
    }, [debounceSearch, searchTerm])


    const handlePageChange = useCallback((page: number) => {
        setPage(page)
    }, []);


    return (
        <>
            <ShopFilter
                day={dateFilter}
                shopId={shopId}
                onDayChange={setDateFilter}
                searchTerm={searchTerm}
                onSearchTermChange={setSearchTerm}
            />
            {
                shopId && <Stats shopId={shopId} />
            }
            {shopId ? (<Card>
                <CardHeader>
                    <CardTitle>Transaction History ({data?.pagination.totalItems || 0})</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        {isPending ? (
                            <Loader />
                        ) : error ? (
                            <div className="p-4">
                                <p className="text-red-600">Error loading transactions. Please try again.</p>
                            </div>
                        ):data && data.transactions.length > 0 ? (
                            <>
                                <ShopTableContent
                                    transactions={data.transactions}
                                />
                                <PaginationComponent
                                    pageDetails={data.pagination}
                                    onPageChange={handlePageChange}
                                />
                            </>
                        ) : (
                            <EmptyState message="No shop transactions found." />
                        )}
                    </div>
                </CardContent>
            </Card>) : (
                <Card>
                    <CardContent className="p-12 text-center">
                        <Store className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Shop</h3>
                        <p className="text-gray-600">Choose a shop from the dropdown above to view detailed billing information</p>
                    </CardContent>
                </Card>
            )}
        </>

    )
}