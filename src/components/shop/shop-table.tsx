'use client';
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CardSearch } from '@/components/card/pending/card-search'
import { ShopTableContent } from '@/components/shop/shop-table-content';
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Loader } from "@/components/loader"
import { Plus } from 'lucide-react'
import { api } from '@/trpc/react'



export function ShopTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [loadingActions, setLoadingActions] = useState<Record<string, 'running' | 'close'>>({})
    const [page, setPage] = useState<number>(1)
    const [limit,] = useState(10)
    const router = useRouter()
    const closeShopMutation = api.admin.shop.closeShop.useMutation();
    const openShopMutation = api.admin.shop.runShop.useMutation();

    const { data, isPending, error, refetch } = api.admin.shop.filterShops.useQuery({
        page: page.toString(),
        limit: limit.toString(),
        identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
    }, {
        staleTime: 0
    })

    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1)
    }, [debounceSearch, searchTerm])



    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])


    const handleCloseShop = useCallback(async (id: string) => {
        setLoadingActions(prev => ({ ...prev, [id]: 'close' }))
        try {
            await closeShopMutation.mutateAsync(id);
            toast.success("Shop closed successfully")
            refetch();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Failed to close shop"
            toast.error(message)
        } finally {
            setLoadingActions(prev => {
                const newState = { ...prev }
                delete newState[id]
                return newState
            })
        }
    }, [closeShopMutation, refetch])

    const handleOpenShop = useCallback(async (id: string) => {
        setLoadingActions(prev => ({ ...prev, [id]: 'running' }))
        try {
            await openShopMutation.mutateAsync(id);
            toast.success("Shop opened successfully")
            refetch();
        } catch (error) {
            const message = error instanceof Error ? error.message : "Failed to open shop"
            toast.error(message)
        } finally {
            setLoadingActions(prev => {
                const newState = { ...prev }
                delete newState[id]
                return newState
            })
        }
    }, [openShopMutation, refetch])

    const onPageChange = useCallback((page: number) => {
        setPage(page)
    }, [])



    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-medium">All Shops ({data?.pagination?.totalItems || 0})</h2>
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

                {isPending ? (
                    <Loader />
                ) : !data || data.shops.length === 0 ? (
                    <EmptyState />
                ) : error ? (
                    <div className="text-red-500">Error: {error.message}</div>
                ) : (
                    <>
                        <ShopTableContent
                            shops={data.shops}
                            onCloseShop={handleCloseShop}
                            onOpenShop={handleOpenShop}
                            loadingActions={loadingActions}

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

