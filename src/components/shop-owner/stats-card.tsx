import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  borderColor?: string;
  iconColor?: string;
  valueColor?: string;
}

export function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  borderColor = "border-l-blue-500",
  iconColor = "text-blue-600",
  valueColor = "text-blue-600"
}: StatsCardProps) {
  return (
    <Card className={`border-l-4 ${borderColor}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${valueColor}`}>{value}</div>
        {description && (
          <span className="text-xs text-muted-foreground">
            {description}
          </span>
        )}
      </CardContent>
    </Card>
  )
}

export function StatsCardSkeleton() {
  return (
    <Card className="border-l-4 border-l-gray-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          <Skeleton className="h-4 w-24" />
        </CardTitle>
        <Skeleton className="h-4 w-4 rounded-full" />
      </CardHeader>
      <CardContent>
        <div>
          <Skeleton className="h-8 w-16 mb-2" />
          <span className="text-xs text-muted-foreground">
            <Skeleton className="h-3 w-32" />
          </span>
        </div>
      </CardContent>
    </Card>
  )
}