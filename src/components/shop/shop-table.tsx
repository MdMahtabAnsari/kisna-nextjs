'use client';
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CardSearch } from '@/components/card/pending/card-search'
import { ShopTableContent } from '@/components/shop/shop-table-content';
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { getShopsWithFilter, closeShop, openShop } from '@/lib/api/shop';
import { ShopFilterWithPaginationSchema } from '@/lib/schema/api-response/shop';
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Loader } from "@/components/loader"
import { Plus } from 'lucide-react'



export function ShopTable() {
    const [shops, setShops] = useState<ShopFilterWithPaginationSchema | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(true)
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [loadingActions, setLoadingActions] = useState<Record<string, 'running' | 'close'>>({})
    const router = useRouter()
    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const fetchShops = useCallback(async (page: number = 1) => {
        setLoading(true)
        const response = await getShopsWithFilter({
            identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
            page: page.toString(),
            limit: '10'
        })
        if (response.status === 'success') {
            setShops(response.data)
        } else {
            toast.error(response.message || 'Failed to fetch shops')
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
        setLoading(false)
    }, [debouncedSearchTerm])

    const handleCloseShop = useCallback(async (id: string) => {
        setLoadingActions(prev => ({ ...prev, [id]: 'close' }))
        const response = await closeShop({ id })
        if (response.status === 'success') {
            toast.success(response.message || 'Shop closed successfully')
            fetchShops(shops?.pagination?.currentPage)
        } else {
            toast.error(response.message || 'Failed to close shop')
        }
        setLoadingActions(prev => {
            const newState = { ...prev }
            delete newState[id]
            return newState
        })
    }, [fetchShops, shops?.pagination?.currentPage])

    const handleOpenShop = useCallback(async (id: string) => {
        setLoadingActions(prev => ({ ...prev, [id]: 'running' }))
        const response = await openShop({ id })
        if (response.status === 'success') {
            toast.success(response.message || 'Shop opened successfully')
            fetchShops(shops?.pagination?.currentPage)
        } else {
            toast.error(response.message || 'Failed to open shop')
        }
        setLoadingActions(prev => {
            const newState = { ...prev }
            delete newState[id]
            return newState
        })
    }, [fetchShops, shops?.pagination?.currentPage])

    const onPageChange = useCallback((page: number) => {
        fetchShops(page)
    }, [fetchShops])

    useEffect(() => {
        fetchShops()
    }, [fetchShops])


    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-medium">All Shops ({shops?.pagination?.totalItems || 0})</h2>
                        <Button onClick={() => router.push('/admin/shops/new')} className="ml-4"><Plus className="h-4 w-4 mr-2" />
                            Add Shop</Button>
                    </div>
                </CardTitle>
                <CardDescription>
                    Manage and view all shops in the system. You can filter by name, address, owner details, and category.

                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <CardSearch
                    searchTerm={searchTerm}
                    onSearchChange={handleSearchChange}
                    placeholder='Search shops, owners, or categories...'
                />

                {loading ? (
                    <Loader />
                ) : !shops || shops.shops.length === 0 ? (
                    <EmptyState />
                ) : (
                    <>
                        <ShopTableContent
                            shops={shops.shops}
                            onCloseShop={handleCloseShop}
                            onOpenShop={handleOpenShop}
                            loadingActions={loadingActions}

                        />

                        <PaginationComponent
                            pageDetails={shops.pagination}
                            onPageChange={onPageChange}
                        />
                    </>
                )}
            </CardContent>
        </Card>
    )
}

