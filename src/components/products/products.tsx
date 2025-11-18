"use client";
import { useQuery } from "@tanstack/react-query";
import { getUserProducts } from "@/lib/api/user/product";
import { ProductCard } from "./card/product-card";
import { ProductWithPagination } from "@/lib/schema/api-response/user/product";
import { PaginationComponent } from "../page/pagination";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Package, AlertCircle} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { ProductSearch } from "./form/serach";
import { useDebounceCallback } from "usehooks-ts";
import { useEffect } from "react";
import { Role } from "../../../generated/prisma";

interface ProductsProps {
    userId: string;
    role: Role;
}


export const Products = ({ userId, role }: ProductsProps) => {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState<string>('1');
    const [limit,] = useState<string>('12'); // Increased for better grid layout
    const router = useRouter();

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const { data, isPending, isError } = useQuery({
        queryKey: ["user-products", page, limit, debouncedSearchTerm],
        queryFn: () => getUserProducts({ page, limit, indentifier: debouncedSearchTerm===''? undefined : debouncedSearchTerm }),
        enabled: !!userId,
    });

    // Loading State
    if (isPending) {
        return (
            <div className="space-y-8">
                {/* Header Skeleton */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-64" />
                        </div>
                        <Skeleton className="h-10 w-32" />
                    </div>

                    {/* Filters Skeleton */}
                    <div className="flex gap-4">
                        <Skeleton className="h-10 w-64" />
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-24" />
                    </div>
                </div>

                {/* Grid Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <Card key={index} className="overflow-hidden">
                            <Skeleton className="aspect-[4/3] w-full" />
                            <div className="p-4 space-y-3">
                                <Skeleton className="h-6 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                                <div className="flex justify-between items-center">
                                    <Skeleton className="h-6 w-20" />
                                    <Skeleton className="h-5 w-16" />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    // Error State
    if (isError || data?.status !== 'success') {
        return (
            <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="relative">
                    <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                        <AlertCircle className="w-12 h-12 text-red-500" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full animate-ping" />
                </div>
                <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold text-gray-900">
                        Unable to load products
                    </h3>
                    <p className="text-gray-600 max-w-md">
                        We&apos;re having trouble loading your products right now. Please try again in a moment.
                    </p>
                </div>
                <Button
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2"
                >
                    Try Again
                </Button>
            </div>
        );
    }

    const products = data.data as ProductWithPagination;

    // Empty State
    if (!products?.products || products.products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                    <Package className="w-12 h-12 text-gray-400" />
                </div>
                <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold text-gray-900">
                        No products found
                    </h3>
                    {role === Role.USER ? (
                    <p className="text-gray-600 max-w-md">
                        You haven&apos;t created any products yet. Start by adding your first product to get started.
                    </p>
                    ) : (
                    <p className="text-gray-600 max-w-md">
                        No products match your search criteria. Try adjusting your search or filters to find what you&apos;re looking for.
                    </p>
                    )}
                </div>
                {role === Role.USER && (
                    <Button className="flex items-center gap-2 cursor-pointer">
                        <Package className="w-4 h-4" />
                        Add Your First Product
                    </Button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header Section */}
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold text-gray-900">
                            My Products
                        </h1>
                        <p className="text-gray-600">
                            Manage and track your product listings
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <Badge variant="secondary" className="text-xs">
                                {products.pagination.totalItems} total products
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                Page {products.pagination.currentPage} of {products.pagination.totalPages}
                            </Badge>
                        </div>
                    </div>
                    {role === Role.USER && (
                        <Button className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 cursor-pointer" onClick={()=>router.push('/customer/products/new')} >
                            <Package className="w-4 h-4" />
                            Add New Product
                        </Button>
                    )}
                </div>

                {/* Filters and Search */}
                <ProductSearch
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.products.map((product, index) => (
                    <div
                        key={product.id}
                        className="animate-in slide-in-from-bottom-4 duration-500"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <ProductCard
                            product={product}
                            className="h-full"
                            isOwner={userId === product.userId}
                            onView={(id) => router.push(`/customer/products/${id}`)}
                            onBuy={(id) => router.push(`/customer/products/${id}/buy`)}
                        />
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {products?.pagination && products.pagination.totalPages > 1 && (
                <div className="flex justify-center pt-8">
                    <div className="bg-white rounded-xl border shadow-sm p-2">
                        <PaginationComponent
                            pageDetails={products.pagination}
                            onPageChange={(newPage) => setPage(newPage.toString())}
                        />
                    </div>
                </div>
            )}

            {/* Footer Stats */}
            <div className="text-center py-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                    Showing {products.products.length} of {products.pagination.totalItems} products
                </p>
            </div>
        </div>
    );
};