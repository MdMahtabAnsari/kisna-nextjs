"use client";
import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { Loader } from '@/components/loader'
import { ShopCard } from '@/components/billing/shop-card';
import { useRouter } from 'next/navigation';
import { api } from '@/trpc/react';

export function ShopPerformance() {
    const router = useRouter();
    const [page, setPage] = useState<number>(1);
    const [limit,] = useState<number>(10);

    const { data, isPending, error } = api.admin.billing.getShopPerformance.useQuery({
        page: page.toString(),
        limit: limit.toString()
    });


    const handlePageChange = useCallback((page: number) => {
        setPage(page);
    }, []);


    const handleShopClick = (shopId: string, name: string) => {
        router.push(`/admin/billing/shops?shopId=${shopId}&name=${name}`);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Shop Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    {isPending ? (
                        <Loader />
                    ) : error ? (
                        <div className="text-red-600">Error loading shop performance data.</div>
                    ) : data && data.shops.length ? (
                        <>
                            {data.shops.map(shop => (
                                <ShopCard key={shop.id} shop={shop} onShopClick={handleShopClick} />
                            ))}

                            <PaginationComponent
                                pageDetails={data.pagination}
                                onPageChange={handlePageChange}
                            />
                        </>
                    ) : (
                        <EmptyState message="No shop performance data available." />
                    )}
                </div>
            </CardContent>
        </Card>
    )
}