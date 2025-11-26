'use client';
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, Calendar, Eye, ShoppingCart, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaCarousel } from "@/components/media/media-crousel";
import { formatDistanceToNow } from "date-fns";
import { Button } from "@/components/ui/button";
import { ProductRouterOutputs } from "@/server/api/routers/user/product";

export interface ProductCardProps {
    product: ProductRouterOutputs['filteredProducts']['products'][number];
    className?: string;
    isOwner?: boolean;
    onView?: (productId: string) => void;
    onBuy?: (productId: string) => void;
}

export const ProductCard = ({ product, className, isOwner, onView, onBuy }: ProductCardProps) => {

    const getStockStatus = () => {
        if (product.quantity === 0) return { text: "Out of stock", color: "bg-red-100 text-red-700 border-red-200" };
        if (product.quantity <= 5) return { text: "Low stock", color: "bg-orange-100 text-orange-700 border-orange-200" };
        return { text: "In stock", color: "bg-green-100 text-green-700 border-green-200" };
    };

    const stockStatus = getStockStatus();

    const handleViewClick = () => {
        onView?.(product.id);
    };

    const handleBuyClick = () => {
        onBuy?.(product.id);
    };

    return (
        <Card className={cn(
            "group relative overflow-hidden border-0 bg-white shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 rounded-2xl",
            className
        )}>
            {/* Media Section */}
            <div className="relative overflow-hidden rounded-t-2xl">
                <div className="aspect-[4/3] overflow-hidden">
                    <MediaCarousel
                        media={product.media}
                        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 left-3 z-20">
                    <div className={cn(
                        "flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-sm shadow-sm text-xs font-medium transition-all duration-300",
                        product.isActive
                            ? "bg-green-500/90 text-white"
                            : "bg-red-500/90 text-white"
                    )}>
                        <div className={cn(
                            "w-1.5 h-1.5 rounded-full animate-pulse",
                            product.isActive ? "bg-green-200" : "bg-red-200"
                        )} />
                        {product.isActive ? "Active" : "Inactive"}
                    </div>
                </div>

                {/* Media Count */}
                {product.media.length > 1 && (
                    <div className="absolute bottom-3 right-3 z-20">
                        <Badge className="bg-black/70 text-white border-0 backdrop-blur-sm text-xs px-2 py-1 rounded-full">
                            <Eye className="w-3 h-3 mr-1" />
                            {product.media.length}
                        </Badge>
                    </div>
                )}
            </div>

            {/* Content Section */}
            <CardContent className="p-5 space-y-4">
                {/* Product Name */}
                <div className="space-y-2">
                    <h3 className="font-bold text-lg leading-tight line-clamp-2 text-gray-900 group-hover:text-primary transition-colors duration-300">
                        {product.name}
                    </h3>
                </div>

                {/* Created Date */}
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>Listed {formatDistanceToNow(new Date(product.createdAt), { addSuffix: true })}</span>
                </div>

                {/* Price & Stock Status */}
                <div className="flex items-end justify-between">
                    <div className="space-y-1">
                        <p className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                            ₹{parseFloat(product.price.toString()).toLocaleString('en-IN')}
                        </p>
                    </div>

                    <Badge className={cn("text-xs font-medium px-3 py-1 rounded-full", stockStatus.color)}>
                        {stockStatus.text}
                    </Badge>
                </div>

                {/* Quantity & Additional Info */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600 font-medium">
                            {product.quantity} available
                        </span>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                        {!product.isDeleted && (
                            <span className="text-green-600 font-medium">✓ Available</span>
                        )}
                    </div>
                </div>
            </CardContent>

            {/* Footer Section with Action Buttons */}
            <CardFooter className="px-5 pb-5 pt-0">
                <div className="w-full space-y-3">
                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        {isOwner ? (
                            // Owner View - View Details Button
                            <Button
                                onClick={handleViewClick}
                                variant="outline"
                                size="sm"
                                className="flex-1 h-9 cursor-pointer"
                            >
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Details
                            </Button>
                        ) : (

                            <Button
                                onClick={handleBuyClick}
                                size="sm"
                                className="flex-1 h-9 cursor-pointer"
                                disabled={product.quantity === 0 || !product.isActive}
                            >
                                <ShoppingCart className="w-4 h-4 mr-2" />
                                {product.quantity === 0 ? "Sold Out" : "Buy Now"}
                            </Button>

                        )}
                    </div>
                </div>
            </CardFooter>

            {/* Hover Ring Effect */}
            <div className="absolute inset-0 rounded-2xl ring-2 ring-transparent group-hover:ring-primary/20 transition-all duration-500 pointer-events-none" />

            {/* Subtle Background Glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 rounded-2xl" />
            </div>
        </Card>
    );
};