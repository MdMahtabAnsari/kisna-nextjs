"use client";
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { toast } from "sonner";
import { Loader } from '@/components/loader'
import { getShopPerformance } from '@/lib/api/billing';
import { ShopPerformanceWithPaginationSchema } from '@/lib/schema/api-response/billing';
import { ShopCard } from '@/components/billing/shop-card';
import { useRouter } from 'next/navigation';

export function ShopPerformance() {
    const [shops, setShops] = useState<ShopPerformanceWithPaginationSchema | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const router = useRouter();

    const fetchShops = useCallback(async (page: number = 1) => {
        setLoading(true);
        const response = await getShopPerformance({ page: page.toString(), limit: '10' });
        if (response.status === 'success') {
            setShops(response.data);
        } else {
            toast.error(response.message || 'Failed to fetch shop performance');
            if (response.statusCode === 404) {
                setShops(prev => {
                    if (prev) {
                        return {
                            shops: [],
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
    }, []);

    const handlePageChange = useCallback((page: number) => {
        fetchShops(page);
    }, [fetchShops]);

    useEffect(() => {
        fetchShops();
    }, [fetchShops]);

    const handleShopClick = (shopId: string,name:string) => {
        router.push(`/admin/billing/shops?shopId=${shopId}&name=${name}`);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Shop Performance Overview</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    {loading ? (
                        <Loader />
                    ) : shops && shops.shops.length ? (
                        <>
                            {shops.shops.map(shop => (
                                <ShopCard key={shop.id} shop={shop} onShopClick={handleShopClick} />
                            ))}

                            <PaginationComponent
                                pageDetails={shops.pagination}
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