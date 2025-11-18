import { User } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { getStatusBadge } from '@/components/recharge/recharge-row';
import { getCardTypeBadge } from '@/components/card/card-row';
import { CardRouterOutputs } from '@/server/api/routers/shop-owner/card';

interface CustomerInfoCardProps {
  customer: CardRouterOutputs['getCardInformation']['card'];
}

export function CustomerInfoCard({ customer }: CustomerInfoCardProps) {
  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <User className="h-8 w-8 text-green-600 mr-3 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <p className="font-medium text-green-900 truncate">{customer.cardHolder}</p>
            </div>
            <div className="flex items-center space-x-2">
              <p className="text-sm text-green-700">{customer.cardNumber}</p>
            </div>
            <div className="flex items-center space-x-4 mt-2">
              <p className="text-xs text-green-600">
                <span className="font-medium">Status:</span> {getStatusBadge(customer.status)}
              </p>
              <p className="text-xs text-green-600">
                <span className="font-medium">Type:</span> {getCardTypeBadge(customer.type)}
              </p>
            </div>
          </div>
        </div>
        <div className="text-right space-y-1">
          <p className="text-sm text-green-700">Balance: ₹{Number(customer.points)}</p>
          <p className="text-sm text-green-700">Points: {Number(customer.points) || 0}</p>
        </div>
      </div>
    </div>
  );
}

export function CustomerInfoCardSkeleton() {
  return (
    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Skeleton className="h-8 w-8 rounded-full mr-3 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <div className="flex items-center space-x-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
            <div className="flex items-center space-x-4 mt-2">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>
        <div className="text-right space-y-1">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  )
}