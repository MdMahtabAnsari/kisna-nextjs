"use client";
import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { toast } from "sonner";
import { Loader } from '@/components/loader'
import { getCardActivites } from '@/lib/api/billing';
import { RechargeActivityWithPagination, TransectionActivityWithPagination } from '@/lib/schema/api-response/billing';
import { RechargeTableContent } from '@/components/billing/activity/recharge-table-content';
import { TransactionTableContent } from '@/components/billing/activity/transaction-table-content';
import { DayEnum } from '@/lib/schema/day';
import { ActivityEnum } from '@/lib/schema/billing';
import { CardSearch } from '@/components/billing/activity/search';
import { FilterCard } from '@/components/recharge/filter-card';
import { Stats } from '@/components/billing/activity/stats';
import { Activity, CreditCard } from 'lucide-react';


export const ActivityTable = () => {
    const [rechargeActivity, setRechargeActivity] = useState<RechargeActivityWithPagination | null>(null);
    const [transactionActivity, setTransactionActivity] = useState<TransectionActivityWithPagination | null>(null);
    const [cardNo, setCardNo] = useState<string>('');
    const [activityType, setActivityType] = useState<ActivityEnum>('RECHARGE');
    const [day, setDay] = useState<DayEnum | "ALL">('ALL');
    const [loading, setLoading] = useState(true);

    const onCardChange = useCallback((cardNo: string) => {
        setCardNo(cardNo);
    }, []);

    const onDayChange = useCallback((day: string) => {
        setDay(day as DayEnum | "ALL");
    }, []);

    const onActivityTypeChange = useCallback((activityType: string) => {
        setActivityType(activityType as ActivityEnum);
    }, []);

    const fetchActivity = useCallback(async (page: number = 1) => {
        if (!cardNo) {
            setLoading(false);
            return;
        }
        setLoading(true);
        const response = await getCardActivites({
            cardNo,
            activity: activityType,
            days: day === 'ALL' ? undefined : day,
            page: page.toString(),
            limit: '10'
        });
        if (response.status === 'success') {
            if (activityType === 'RECHARGE') {
                setRechargeActivity(response.data);
            } else {
                setTransactionActivity(response.data);
            }
        }
        else {
            toast.error("Failed to fetch activity");
            if (response.statusCode === 404) {
                if (activityType === 'RECHARGE') {
                    setRechargeActivity(prev => {
                        if (prev) {
                            return {
                                activities: [],
                                pagination: {
                                    ...prev.pagination,
                                    totalItems: 0
                                }
                            }
                        }
                        return null
                    })
                } else {
                    setTransactionActivity(prev => {
                        if (prev) {
                            return {
                                activities: [],
                                pagination: {
                                    ...prev.pagination,
                                    totalItems: 0
                                }
                            }
                        }
                        return null
                    });
                }
            }
        }
        setLoading(false);
    }, [activityType, cardNo, day]);

    const onPageChange = useCallback((page: number) => {
        fetchActivity(page);
    }, [fetchActivity])

    useEffect(() => {
        fetchActivity();
    }, [fetchActivity]);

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
                                <CardTitle>Activity History({activityType === 'RECHARGE' ? rechargeActivity?.pagination?.totalItems ? rechargeActivity.pagination.totalItems : 0 : transactionActivity?.pagination?.currentPage ? transactionActivity.pagination.totalItems : 0})
                                </CardTitle>
                                <CardDescription>
                                    View and manage all transactions.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {loading ? (
                                    <Loader />
                                ) : (
                                    activityType === 'RECHARGE' ? (
                                        rechargeActivity && rechargeActivity.activities.length > 0 ? (
                                            <>
                                                <RechargeTableContent
                                                    activities={rechargeActivity.activities}
                                                />
                                                <PaginationComponent
                                                    pageDetails={rechargeActivity.pagination}
                                                    onPageChange={onPageChange}
                                                />
                                            </>
                                        ) : (
                                            <EmptyState message="No recharge activities found." />
                                        )
                                    ) : (
                                        transactionActivity && transactionActivity.activities.length > 0 ? (
                                            <>
                                                <TransactionTableContent
                                                    activities={transactionActivity.activities}
                                                />
                                                <PaginationComponent
                                                    pageDetails={transactionActivity.pagination}
                                                    onPageChange={onPageChange}
                                                />
                                            </>
                                        ) : (
                                            <EmptyState message="No transaction activities found." />
                                        )
                                    )
                                )
                                }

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




// <Card>
//             <CardHeader>
//                 <CardTitle>Total transactions({transactions?.pagination.totalItems || 0})</CardTitle>
//                 <CardDescription>
//                     View and manage all transactions.
//                 </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//                 {loading ? (
//                     <Loader />
//                 ) : transactions && transactions.transactions.length > 0 ? (
//                     <>
//                         <TransactionTableContent
//                             transactions={transactions.transactions}
//                             onViewDetails={onViewDetails}
//                             loadingActions={loadingActions}
//                             onRefund={() => { }}
//                         />
//                         <PaginationComponent
//                             pageDetails={transactions.pagination}
//                             onPageChange={onPageChange}
//                         />
//                     </>
//                 ) : (
//                     <EmptyState message="No recharge transactions found." />
//                 )}
//                 {
//                     transactionModalData && (
//                         <TransactionModal
//                             transaction={transactionModalData}
//                             onRefund={() => { }}
//                         />
//                     )
//                 }
//             </CardContent>
//         </Card>
