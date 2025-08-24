"use client"
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Store, Calendar, Search, Building } from 'lucide-react';
import { getAllShopsWithIdAndName } from '@/lib/api/shop'
import { useEffect, useState } from 'react'
import { ShopByIdAndName } from '@/lib/schema/api-response/shop';
import { toast } from 'sonner'
import { DayEnum } from '@/lib/schema/day';
import { useRouter } from 'next/navigation';


interface Props {
    day: DayEnum | 'ALL';
    shopId: string | undefined;
    onDayChange: (day: DayEnum | 'ALL') => void;
    searchTerm: string;
    onSearchTermChange: (searchTerm: string) => void;
}


export const ShopFilter = ({
    day,
    shopId,
    onDayChange,
    searchTerm,
    onSearchTermChange
}: Props) => {
    const [shops, setShops] = useState<ShopByIdAndName[] | null>(null);
    const router = useRouter();

    const fetchShops = async () => {
        const shops = await getAllShopsWithIdAndName();
        if (shops.status === 'success') {
            setShops(shops.data.shops);
        } else {
            toast.error(shops.message || 'Failed to fetch shops');
        }
    };

    useEffect(() => {
        fetchShops();
    }, []);
    return (

        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Store className="h-5 w-5 mr-2" />
                    Select Shop
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Select value={shopId} onValueChange={(value) => router.push(`/admin/billing/shops?shopId=${value}&name=${shops?.find(shop => shop.id === value)?.name}`)}>
                        <SelectTrigger>
                            <Building className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Choose a shop" />
                        </SelectTrigger>
                        <SelectContent>
                            {shops && shops.map(shop => (
                                <SelectItem key={shop.id} value={shop.id}>
                                    {shop.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    {shopId && (
                        <>
                            <Select value={day} onValueChange={onDayChange}>
                                <SelectTrigger>
                                    <Calendar className="h-4 w-4 mr-2" />
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All</SelectItem>
                                    <SelectItem value="1">Today</SelectItem>
                                    <SelectItem value="7">Last 7 Days</SelectItem>
                                    <SelectItem value="30">Last 30 Days</SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <Input
                                    placeholder="Search transactions..."
                                    value={searchTerm}
                                    onChange={(e) => onSearchTermChange(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};