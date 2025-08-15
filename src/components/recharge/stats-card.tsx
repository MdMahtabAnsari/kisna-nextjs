import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    iconColor?: string;
    suffix?: string;
    prefix?: string;
    formatValue?: boolean;
}

export const StatsCard = ({
    title,
    value,
    icon: Icon,
    iconColor = "text-blue-600",
    suffix = "",
    prefix = "",
    formatValue = false
}: StatsCardProps) => {
    const formatDisplayValue = () => {
        if (formatValue && typeof value === 'number') {
            return value.toLocaleString();
        }
        return value;
    };

    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center">
                    <Icon className={`h-8 w-8 ${iconColor}`} />
                    <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">{title}</p>
                        <p className="text-2xl font-bold text-gray-900">
                            {prefix}{formatDisplayValue()}{suffix}
                        </p>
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
                        <Skeleton className="h-6 w-24" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};