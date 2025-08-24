import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    subtitle?: string;
    prefix?: string;
    suffix?: string
}

export function StatsCard({
    title,
    value,
    icon = <DollarSign className="h-4 w-4 text-muted-foreground" />,
    subtitle,
    prefix,
    suffix

}: StatsCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                {icon}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    {prefix}{value}{suffix}
                </div>
                {subtitle && (
                    <p className="text-xs text-muted-foreground">
                        {subtitle}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}

export function StatsCardSkeleton() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    <Skeleton className="h-4 w-1/2" />
                </CardTitle>
                <Skeleton className="h-4 w-4" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">
                    <Skeleton className="h-8 w-1/4" />
                </div>
                <div className="text-xs text-muted-foreground">
                    <Skeleton className="h-4 w-1/2" />
                </div>
            </CardContent>
        </Card>
    );
}