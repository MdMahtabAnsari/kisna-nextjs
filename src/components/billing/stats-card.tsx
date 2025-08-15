import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconColor: string;
    change?: {
        value: string;
        icon: LucideIcon;
        color: string;
        label: string;
    };
    prefix?: string;
    suffix?: string;
    formatValue?: boolean;
}

export const StatsCard = ({
    title,
    value,
    icon: Icon,
    iconColor,
    change,
    prefix = "",
    suffix = "",
    formatValue = false
}: StatsCardProps) => {
    const formatDisplayValue = (val: string | number) => {
        if (typeof val === 'number' && formatValue) {
            return val.toLocaleString();
        }
        return val.toString();
    };

    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center">
                    <Icon className={`h-8 w-8 ${iconColor}`} />
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">{title}</p>
                        <p className="text-2xl font-bold text-gray-900">
                            {prefix}{formatDisplayValue(value)}{suffix}
                        </p>
                        {change && (
                            <p className={`text-xs ${change.color} flex items-center mt-1`}>
                                <change.icon className="h-3 w-3 mr-1" />
                                {change.value} {change.label}
                            </p>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export const StatsCardSkeleton = () => {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center">
                    <Skeleton className="h-8 w-8" />
                    <div className="ml-4">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-6 w-24 mt-1" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
