"use client";
import { ProductMediaComponent } from "@/components/media/product-media";
import { Description } from "./description";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Negociation } from "./negociation/negotiation";
import {
    MapPin,
    Calendar,
    Package,
    Phone,
    MessageSquare,
    TrendingUp,
    Clock,
    Check,
    FilePenLine,
    Trash
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import {api} from "@/trpc/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ProductProps {
    productId: string;
    userId: string;
}

export const Product = ({ productId, userId }: ProductProps) => {
    const { data, isPending, isError } = api.user.product.getProductById.useQuery(productId);
    const router = useRouter();

    const formatPhoneNumber = (phone: string) => {
        return phone.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    };

    // Loading State
    if (isPending) {
        return (
            <div className="max-w-7xl mx-auto p-4 lg:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <Skeleton className="aspect-video w-full rounded-xl" />
                        <div className="flex gap-2">
                            {[...Array(4)].map((_, i) => (
                                <Skeleton key={i} className="w-16 h-16 rounded-lg" />
                            ))}
                        </div>
                    </div>
                    <div className="space-y-6">
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-8 w-1/2" />
                        <Skeleton className="h-20 w-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-4 w-4/6" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Error State
    if (isError) {
        return (
            <div className="max-w-7xl mx-auto p-4 lg:p-6">
                <Card className="border-red-200 bg-red-50">
                    <CardContent className="p-12 text-center">
                        <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                            <Package className="w-10 h-10 text-red-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-red-900 mb-3">Product Not Found</h3>
                        <p className="text-red-700 mb-6">We couldn&apos;t load this product. It may have been removed or doesn&apos;t exist.</p>
                        <Button onClick={() => router.back()} className="bg-red-600 hover:bg-red-700">
                            Go Back
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4 lg:p-6">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Media Section */}
                <div className="space-y-6">
                    {data.media && data.media.length > 0 && (
                        <ProductMediaComponent media={data.media} />
                    )}

                </div>

                {/* Product Information */}
                <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-4">
                        <div className="space-y-3">
                            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                                {data.name}
                            </h1>

                            {/* Status and Rating */}
                            <div className="flex flex-wrap items-center gap-3">
                                <Badge
                                    variant={data.isActive ? "default" : "destructive"}
                                    className={cn(
                                        "px-3 py-1.5 font-medium",
                                        data.isActive
                                            ? "bg-green-100 text-green-700 hover:bg-green-200"
                                            : "bg-red-100 text-red-700"
                                    )}
                                >
                                    {data.isActive ? (
                                        <><Check className="w-3 h-3 mr-1" /> Active</>
                                    ) : (
                                        "Inactive"
                                    )}
                                </Badge>

                            </div>
                        </div>

                        {/* Price Section */}
                        <Card className="p-6 bg-gradient-to-br from-primary/5 via-primary/3 to-transparent border-primary/20">
                            <div className="space-y-4">
                                <div className="flex items-baseline gap-4">
                                    <span className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                                        ₹{data.price.toFixed(2)}
                                    </span>
                                </div>

                                {/* Stock Status */}
                                <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                                    <div className="flex items-center gap-2">
                                        <div className={cn(
                                            "w-3 h-3 rounded-full",
                                            data.quantity > 0 ? "bg-green-500 animate-pulse" : "bg-red-500"
                                        )} />
                                        <span className="font-semibold text-gray-900">
                                            {data.quantity > 0 ? "In Stock" : "Out of Stock"}
                                        </span>
                                    </div>
                                    <Separator orientation="vertical" className="h-4" />
                                    <div className="flex items-center gap-1 text-gray-600">
                                        <Package className="w-4 h-4" />
                                        <span className="font-medium">{data.quantity} units available</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Action Buttons */}
                        {
                            userId !== data.userId && (
                                <Link href={`/admin/products/${data.id}/buy`} className="flex items-center gap-2 border-2 w-full">
                                <Button
                                    variant="outline"
                                    className="w-full cursor-pointer"
                                    disabled={data.quantity === 0}
                                >
                                    <TrendingUp className="w-5 h-5" />
                                    Buy Now
                                </Button>
                                </Link>
                            )}
                            {
                                userId === data.userId && (
                                    <div className="grid grid-cols-2 gap-4 lg:grid lg:grid-cols-2">
                                        <Link href={`/customer/products/${data.id}/edit`} className="flex items-center gap-2 border-2">
                                        <Button
                                            variant="outline"
                                            className="w-full cursor-pointer"
                                        >
                                            <FilePenLine className="w-5 h-5" />
                                            Edit Product
                                        </Button>
                                        </Link>
                                        <Link href={`/customer/products/${data.id}/delete`} className="flex items-center gap-2 border-2">
                                        <Button
                                            variant="destructive"
                                            className="w-full cursor-pointer"
                                        >
                                            <Trash className="w-5 h-5" />
                                            Delete Product
                                        </Button>
                                        </Link>
                                    </div>
                                )
                            }

                    </div>
                    <Separator />
                    {/* Negotiation Section */}
                    <Negociation isOwner={userId === data.userId} productId={data.id} />
                    {/* Negociation Button */}
                    {
                        userId !== data.userId && (
                            <Button
                                variant="outline"
                                className="flex items-center gap-2 border-2 w-full"
                            >
                                <TrendingUp className="w-5 h-5" />
                                Negociate
                            </Button>
                        )
                    }
                    <Separator />

                    {/* Product Description */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-primary" />
                                Product Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Description
                                htmlString={data.description}
                                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                            />
                        </CardContent>
                    </Card>

                    {/* Pickup Address */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary" />
                                Pickup Location
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                                    <div className="space-y-1">
                                        <p className="font-semibold text-gray-900">
                                            {data.pickupAddress.city}, {data.pickupAddress.state}
                                        </p>
                                        <p className="text-gray-600">{data.pickupAddress.address}</p>
                                        <p className="text-sm text-gray-500">
                                            {data.pickupAddress.zipCode}, {data.pickupAddress.country}
                                        </p>
                                    </div>
                                </div>

                                <Separator />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm font-medium">{formatPhoneNumber(data.pickupAddress.phone)}</span>
                                    </div>
                                    {data.pickupAddress.alternatePhone && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-gray-400" />
                                            <span className="text-sm text-gray-600">{formatPhoneNumber(data.pickupAddress.alternatePhone)}</span>
                                        </div>
                                    )}
                                </div>

                                {data.pickupAddress.isDefault && (
                                    <Badge variant="secondary" className="w-fit">
                                        Default Address
                                    </Badge>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Timeline */}
                    <Card className="bg-gray-50">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2 text-gray-600">
                                    <Clock className="w-4 h-4" />
                                    <span>Listed {formatDistanceToNow(data.createdAt, { addSuffix: true })}</span>
                                </div>
                                {data.updatedAt !== data.createdAt && (
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Calendar className="w-4 h-4" />
                                        <span>Updated {formatDistanceToNow(data.updatedAt, { addSuffix: true })}</span>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};