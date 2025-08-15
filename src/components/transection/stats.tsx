"use client";
import { StatsCard, StatsCardSkeleton } from "@/components/recharge/stats-card";
import { getTotalTransactionAmount, getTotalTransactionCount } from "@/lib/api/transection";
import { getActiveShopCount } from "@/lib/api/shop";
import { useEffect, useState } from "react";
import { Wallet, ShoppingCart, Store } from "lucide-react";

export function Stats() {
    const [totalAmount, setTotalAmount] = useState<string | null>(null);
    const [totalTransections, setTotalTransections] = useState<number | null>(null);
    const [totalActiveShops, setTotalActiveShops] = useState<number | null>(null);

    const fetchStats = async () => {
        const [totalAmount, totalTransections, totalActiveShops] = await Promise.all([
            getTotalTransactionAmount(),
            getTotalTransactionCount(),
            getActiveShopCount()
        ]);

        if (totalAmount.status === "success") {
            setTotalAmount(totalAmount.data.totalAmount);
        }
        if (totalTransections.status === "success") {
            setTotalTransections(totalTransections.data.totalTransections);
        }
        if (totalActiveShops.status === "success") {
            setTotalActiveShops(totalActiveShops.data.totalActiveShops);
        }
    }

    useEffect(() => {
        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {
                totalAmount ? (
                    <StatsCard
                        title="Total Transaction Value"
                        value={totalAmount}
                        icon={Wallet}
                        iconColor="text-blue-600"
                        prefix="₹"
                        formatValue={true}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalTransections !== null ? (
                    <StatsCard
                        title="Total Transactions"
                        value={totalTransections}
                        icon={ShoppingCart}
                        iconColor="text-purple-600"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                totalActiveShops !== null ? (
                    <StatsCard
                        title="Active Shops"
                        value={totalActiveShops}
                        icon={Store}
                        iconColor="text-orange-600"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}


// <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <IndianRupee className="h-8 w-8 text-blue-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Total Transaction Value</p>
//                   <p className="text-2xl font-bold text-gray-900">₹{totalAmount.toFixed(2)}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <CreditCard className="h-8 w-8 text-green-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Points Earned</p>
//                   <p className="text-2xl font-bold text-gray-900">{totalPoints} pts</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <ShoppingCart className="h-8 w-8 text-purple-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Total Transactions</p>
//                   <p className="text-2xl font-bold text-gray-900">{filteredTransactions.length}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center">
//                 <Store className="h-8 w-8 text-orange-600" />
//                 <div className="ml-4">
//                   <p className="text-sm font-medium text-gray-600">Active Shops</p>
//                   <p className="text-2xl font-bold text-gray-900">{uniqueShops.length}</p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>