"use client";
import { Timeline, TimelineItem, TimelineDescription, TimelineHeader, TimelineTime, TimelineTitle } from "@/components/timeline/timeline";
import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from "@/components/ui/button";
import { StatusMediaModal } from "@/components/orders/status-media-modal";
import Link from "next/link";
import { rolePrefix } from "@/components/orders/status/status-form";
import { useSession } from "next-auth/react"
import { Role } from "@/generated/prisma";

interface OrderTimelineProps {
    statuses: OrderRouterOutputs['getOrderById']['statuses'];
    orderId: string;
}

export function OrderTimeline({ statuses, orderId }: OrderTimelineProps) {
    const { data: session } = useSession();
    const userRole = session?.user.role;
    return (
        <Card className="w-full shadow-md rounded-xl">
            <CardHeader>
                <CardTitle className="text-lg font-semibold">Order Timeline</CardTitle>
                <CardDescription className="text-sm text-gray-500">
                    Track the progress of your order through various stages
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Timeline className="p-6">
                    {statuses.map((status) => (
                        <TimelineItem key={status.id}>
                            <TimelineHeader>
                                <TimelineTime>
                                    {status.createdAt.toLocaleDateString()} {' '}
                                    {status.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', formatMatcher: 'best fit', hour12: true })}
                                </TimelineTime>
                                <TimelineTitle className={status.isCurrent ? "text-blue-600 animate-bounce animate-infinite animate-ease-in-out animate-normal animate-fill-both" : ""}>{status.name}</TimelineTitle>
                            </TimelineHeader>
                            <TimelineDescription>
                                <p className="mb-2 text-gray-700">{status.description}</p>
                                {status.media.length > 0 && (
                                    <StatusMediaModal
                                        status={status.media}
                                        trigger={
                                            <Button variant="outline" size="sm">
                                                View Media
                                            </Button>
                                        }
                                    />
                                )}

                            </TimelineDescription>
                        </TimelineItem>
                    ))}
                </Timeline>
            </CardContent>
            <CardFooter>
                <Link href={`/${rolePrefix(userRole as Role)}/orders/${orderId}/status/new`}>
                    <Button variant="outline" size="sm" className="cursor-pointer">
                        Add Status Update
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}