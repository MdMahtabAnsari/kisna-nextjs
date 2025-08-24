"use client";
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { toast } from "sonner";
import { Loader } from '@/components/loader'
import { getBillingtransactions } from '@/lib/api/billing';
import { BillingWithPaginationSchema } from '@/lib/schema/api-response/billing';
import { ShopTableContent } from '@/components/billing/shop/shop-table-content';
import { DayEnum } from '@/lib/schema/day';
import { useDebounceCallback } from 'usehooks-ts';
import { ShopFilter } from '@/components/billing/shop/filter';
import { Store } from 'lucide-react';
import { Stats } from "@/components/billing/shop/stats";

export function ShopTransactionTable({ shopId }: { shopId: string | undefined }) {
    const [transactions, settransactions] = useState<BillingWithPaginationSchema | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [dateFilter, setDateFilter] = useState<DayEnum | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const fetchShops = useCallback(async (page: number = 1) => {
        if (!shopId) {
            setLoading(false);
            return;
        }
        setLoading(true);
        const response = await getBillingtransactions({
            shopId,
            page: page.toString(),
            limit: '10',
            days: dateFilter === 'ALL' ? undefined : dateFilter,
            identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm
        });
        if (response.status === 'success') {
            settransactions(response.data);
        } else {
            toast.error(response.message || 'Failed to fetch shop performance');
            if (response.statusCode === 404) {
                settransactions(prev => {
                    if (prev) {
                        return {
                            transections: [],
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
        setLoading(false);
    }, [dateFilter, debouncedSearchTerm, shopId]);

    const handlePageChange = useCallback((page: number) => {
        fetchShops(page);
    }, [fetchShops]);

    useEffect(() => {
        fetchShops();
    }, [fetchShops]);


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
                    <CardTitle>Transaction History ({transactions?.pagination.totalItems})</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        {loading ? (
                            <Loader />
                        ) : transactions && transactions.transections.length > 0 ? (
                            <>
                                <ShopTableContent
                                    transactions={transactions.transections}
                                />
                                <PaginationComponent
                                    pageDetails={transactions.pagination}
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