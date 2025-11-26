"use client";
import { StatsCardSkeleton, StatsCard } from "@/components/customer/card/stats-card";
import {ListOrdered,CalendarCheck,Truck,BanknoteArrowDown } from "lucide-react";
import { api } from '@/trpc/react';
export function Stats() {

    const {data:totalOrder,isPending:totalOrderLoading,error:totalOrderError} = api.user.order.orderCountByStatus.useQuery();
    const {data:totalConfirmedOrders,isPending:totalConfirmedOrdersLoading,error:totalConfirmedOrdersError} = api.user.order.orderCountByStatus.useQuery("CONFIRMED");
    const {data:totalDeliveredOrders,isPending:totalDeliveredOrdersLoading,error:totalDeliveredOrdersError} = api.user.order.orderCountByStatus.useQuery("DELIVERED");
    const {data:totalRefundedOrders,isPending:totalRefundedOrdersLoading,error:totalRefundedOrdersError} = api.user.order.orderCountByStatus.useQuery("REFUNDED");



    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {
                !totalOrderLoading && !totalOrderError ? (
                    <StatsCard
                        title="Total Transaction"
                        value={totalOrder}
                        icon={<ListOrdered />}
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalConfirmedOrdersLoading && !totalConfirmedOrdersError ? (
                    <StatsCard
                        title="Total Confirmed Orders"
                        value={totalConfirmedOrders}
                        icon={<CalendarCheck />}
                        // prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }

            {
                !totalDeliveredOrdersLoading && !totalDeliveredOrdersError ? (
                    <StatsCard
                        title="Total Delivered Orders"
                        value={totalDeliveredOrders}
                        icon={<Truck />}
                        // prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
            {
                !totalRefundedOrdersLoading && !totalRefundedOrdersError ? (
                    <StatsCard
                        title="Total Refunded Orders"
                        value={totalRefundedOrders}
                        icon={<BanknoteArrowDown />}
                        // prefix="₹"
                    />
                ) : <StatsCardSkeleton />
            }
        </div>
    )
}