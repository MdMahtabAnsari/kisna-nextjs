"use client";
import { orderWithStatusAndProductAndPaginationSchema } from "@/lib/schema/api-response/user/orders";
import { OrderTableContent } from "./order-table-content";
import { EmptyState } from "../card/empty-state";
import { getUserOrders } from "@/lib/api/user/order";
import { OrderFilterCard } from "./order-filter";
import { useQuery } from "@tanstack/react-query";
import { DayEnum } from "@/lib/schema/day";
import { OrderStatusName } from "../../../generated/prisma";
import { useState,useEffect } from "react";
import { useDebounceCallback } from "usehooks-ts";
import { PaginationComponent } from "../page/pagination";

export  function OrderTable(){
    const [status, setStatus] = useState<OrderStatusName | 'ALL'>('ALL');
    const [day, setDay] = useState<DayEnum | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [page, setPage] = useState<string>('1');
    const [limit, setLimit] = useState<string>('10');

     useEffect(() => {
            debounceSearch(searchTerm)
        }, [debounceSearch, searchTerm])

    const { data, isPending,isError} = useQuery({
        queryKey: ['user-orders', status, day, debouncedSearchTerm, page, limit],
        queryFn: () => getUserOrders({
            status: status === 'ALL' ? undefined : status,
            days: day === 'ALL' ? undefined : day,
            indentifier: debouncedSearchTerm,
            page: page,
            limit: limit
        })
    })
