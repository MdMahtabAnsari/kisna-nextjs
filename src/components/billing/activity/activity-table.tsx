"use client";
import { useState, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { Loader } from '@/components/loader'
import { RechargeTableContent } from '@/components/billing/activity/recharge-table-content';
import { TransactionTableContent } from '@/components/billing/activity/transaction-table-content';
import { DayEnum } from '@/lib/schema/day';
import { ActivityEnum } from '@/lib/schema/billing';
import { CardSearch } from '@/components/billing/activity/search';
import { FilterCard } from '@/components/recharge/filter-card';
import { Stats } from '@/components/billing/activity/stats';
import { Activity, CreditCard } from 'lucide-react';
import {api} from '@/trpc/react';
import { rechargeAndTransectionFilter} from "@/lib/schema/billing";

export const ActivityTable = () => {
    const [cardNo, setCardNo] = useState<string>('');
    const [activityType, setActivityType] = useState<ActivityEnum>('RECHARGE');
    const [day, setDay] = useState<DayEnum | "ALL">('ALL');
    const [page, setPage] = useState<number>(1);
    const [limit,] = useState<number>(10);

    const {data,isPending,error} = api.admin.billing.getCardActivities.useQuery({
        cardNo,
        activity: activityType,
        days: day === 'ALL' ? undefined : day,
        page: page.toString(),
        limit: limit.toString()
    },{
        enabled:rechargeAndTransectionFilter.safeParse({cardNo,activity:activityType,days:day==='ALL'?undefined:day,page:page.toString(),limit:limit.toString()}).success
    });

    const onCardChange = useCallback((cardNo: string) => {
        setCardNo(cardNo);
        setPage(1);
    }, []);

    const onDayChange = useCallback((day: string) => {
        setDay(day as DayEnum | "ALL");
        setPage(1);
    }, []);

    const onActivityTypeChange = useCallback((activityType: string) => {
        setActivityType(activityType as ActivityEnum);
        setPage(1);
    }, []);

    const onPageChange = useCallback((page: number) => {
        setPage(page);
    }, [])

    return (
        <>
            <CardSearch
                searchCardNumber={cardNo}
                searchCard={onCardChange}
            />
            {
                cardNo ? (
                    <>
                        <Stats cardNo={cardNo} />
                        <FilterCard
                            searchTerm=""
                            onSearchChange={() => { }}
                            showSearch={false}
                            showClearButton={false}
                            dateFilter={day}
                            onDateFilterChange={onDayChange}
                            showDateFilter={true}
                            customFilters={[
                                {
                                    value: activityType,
                                    onChange: onActivityTypeChange,
                                    placeholder: "Select Activity Type",
                                    options: [
                                        { value: 'RECHARGE', label: 'Recharge' },
                                        { value: 'TRANSECTION', label: 'Transaction' }
                                    ],
                                    icon: Activity
                                }
                            ]}
                            title='Filter Activity'
                        />
                        <Card>
                            <CardHeader>
                                <CardTitle>Activity History({data?.pagination.totalItems || 0})
                                </CardTitle>
                                <CardDescription>
                                    View and manage all transactions.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {isPending ? (
                                    <Loader />
                                ) : error ? (
                                    <div className="text-red-600">Error loading activities.</div>
                                ) : (
                                    activityType === 'RECHARGE' ? (
                                        data?.activities && data.activities.length > 0 ? (
                                            <>
                                                <RechargeTableContent
                                                    activities={data.activities}
                                                />
                                                <PaginationComponent
                                                    pageDetails={data.pagination}
                                                    onPageChange={onPageChange}
                                                />
                                            </>
                                        ) : (
                                            <EmptyState message="No recharge activities found." />
                                        )
                                    ) : (
                                        data?.activities && data.activities.length > 0 ? (
                                            <>
                                                <TransactionTableContent
                                                    activities={data.activities}
                                                />
                                                <PaginationComponent
                                                    pageDetails={data.pagination}
                                                    onPageChange={onPageChange}
                                                />
                                            </>
                                        ) : (
                                            <EmptyState message="No transaction activities found." />
                                        )
                                    )
                                ) }
                            </CardContent>
                        </Card>
                    </>
                ) : (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for a Card</h3>
                            <p className="text-gray-600">Enter a card number above to view complete activity history</p>
                        </CardContent>
                    </Card>
                )
            }
        </>
    )
}