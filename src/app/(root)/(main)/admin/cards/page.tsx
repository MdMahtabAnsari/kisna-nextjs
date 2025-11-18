'use client'
import { CardComponent, CardSkeleton } from '@/components/card/card'
import {
  CreditCard,
  CheckCircle,
  Ban,
  Clock
} from 'lucide-react'
import { CardTable } from "@/components/card/card-table";
import { api } from '@/trpc/react'

export default function CardsManagement() {

  const { data: totalCards, isPending: totalCardsPending } = api.admin.card.filterCardCountByStatus.useQuery({});
  const { data: activeCards, isPending: activeCardsPending } = api.admin.card.filterCardCountByStatus.useQuery({ status: 'ACTIVE' });
  const { data: pendingCards, isPending: pendingCardsPending } = api.admin.card.filterCardCountByStatus.useQuery({ status: 'PENDING' });
  const { data: blockedCards, isPending: blockedCardsPending } = api.admin.card.filterCardCountByStatus.useQuery({ status: 'BLOCKED' });



  return (
    <div className="space-y-6">
      {/* Header */}
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">

        {
          totalCardsPending ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Total Cards"
              icon={<CreditCard className="h-6 w-6 text-primary" />}
              value={totalCards?.totalCards || 0}
            />
          )
        }
        {
          activeCardsPending ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Active Cards"
              icon={<CheckCircle className="h-6 w-6 text-green-600" />}
              value={activeCards?.totalCards || 0}
            />
          )
        }
        {
          pendingCardsPending ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Pending Cards"
              icon={<Clock className="h-6 w-6 text-yellow-600" />}
              value={pendingCards?.totalCards || 0}
            />
          )
        }
        {
          blockedCardsPending ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Blocked Cards"
              icon={<Ban className="h-6 w-6 text-red-600" />}
              value={blockedCards?.totalCards || 0}
            />
          )
        }
      </div>
      {/* Filters and Table */}
      <CardTable />
    </div>
  )
}
