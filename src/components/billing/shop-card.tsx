"use client";
import { ArrowRight } from "lucide-react";
import { ShopPerformanceSchema } from "@/lib/schema/api-response/billing";

interface ShopCardProps {
    shop: ShopPerformanceSchema;
    onShopClick: (shopId: string,name:string) => void;
}

export const ShopCard = ({ shop, onShopClick }: ShopCardProps) => {
    const formatDate = (date: Date | null) => {
        if (!date) return "N/A";
        return new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            formatMatcher: "best fit"
        });
    };

    return (
        <div
            className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 cursor-pointer transition-colors"
            onClick={() => onShopClick(shop.id, shop.name)}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                        <h4 className="font-semibold text-gray-900">{shop.name}</h4>
                        <span className="text-sm text-gray-500">ID: {shop.id}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 text-sm">
                        <div>
                            <p className="text-gray-600">Today Revenue</p>
                            <p className="font-semibold text-green-600">
                                ₹{shop.todayRevenue}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600">Today Transactions</p>
                            <p className="font-semibold text-blue-600">{shop.todayTransactionCount}</p>
                        </div>
                        <div>
                            <p className="text-gray-600">Monthly Revenue</p>
                            <p className="font-semibold text-gray-900">
                                ₹{shop.monthRevenue}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600">Last Transaction</p>
                            <p className="font-semibold text-gray-600">
                                {formatDate(shop.lastTransaction)}
                            </p>
                        </div>
                    </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400 self-end sm:self-center ml-0 sm:ml-4" />
            </div>
        </div>
    );
};