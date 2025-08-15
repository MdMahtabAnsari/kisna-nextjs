'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { CardComponent, CardSkeleton } from '@/components/card/card'
import { getCardsCountWithStatusFilter } from '@/lib/api/card'
import {
  CreditCard,
  CheckCircle,
  Plus,
  Ban,
  Clock
} from 'lucide-react'
import { CardTable } from "@/components/card/card-table";

export default function CardsManagement() {
  const router = useRouter()
  const [totalsCardCount, setTotalsCardCount] = useState<number | null>(null)
  const [activeCardCount, setActiveCardCount] = useState<number | null>(null)
  const [pendingCardCount, setPendingCardCount] = useState<number | null>(null)
  const [blockedCardCount, setBlockedCardCount] = useState<number | null>(null)

  const fetchCardCounts = async () => {
    const [totalCards, activeCards, pendingCards, blockedCards] = await Promise.all([
      getCardsCountWithStatusFilter({}),
      getCardsCountWithStatusFilter({ status: 'ACTIVE' }),
      getCardsCountWithStatusFilter({ status: 'PENDING' }),
      getCardsCountWithStatusFilter({ status: 'BLOCKED' })
    ]);
    if (totalCards.status === "success") {
      setTotalsCardCount(totalCards.data.totalCards);
    }
    else {
      toast.error(totalCards.message);
    }
    if (activeCards.status === "success") {
      setActiveCardCount(activeCards.data.totalCards);
    }
    else {
      toast.error(activeCards.message);
    }
    if (activeCards.status === "success") {
      setActiveCardCount(activeCards.data.totalCards);
    }
    else {
      toast.error(activeCards.message);
    }
    if (pendingCards.status === "success") {
      setPendingCardCount(pendingCards.data.totalCards);
    }
    else {
      toast.error(pendingCards.message);
    }
    if (blockedCards.status === "success") {
      setBlockedCardCount(blockedCards.data.totalCards);
    }
    else {
      toast.error(blockedCards.message);
    }
  }

  useEffect(() => {
    fetchCardCounts();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Card Management</h1>
          <p className="text-muted-foreground">
            Manage all reward cards in the system
          </p>
        </div>
        <Button onClick={() => router.push('/admin/cards/new')}>
          <Plus className="mr-2 h-4 w-4" />
          Issue New Card
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">

        {
          totalsCardCount === null ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Total Cards"
              icon={<CreditCard className="h-6 w-6 text-primary" />}
              value={totalsCardCount}
            />
          )
        }
        {
          activeCardCount === null ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Active Cards"
              icon={<CheckCircle className="h-6 w-6 text-green-600" />}
              value={activeCardCount}
            />
          )
        }
        {
          pendingCardCount === null ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Pending Cards"
              icon={<Clock className="h-6 w-6 text-yellow-600" />}
              value={pendingCardCount}
            />
          )
        }
        {
          blockedCardCount === null ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Blocked Cards"
              icon={<Ban className="h-6 w-6 text-red-600" />}
              value={blockedCardCount}
            />
          )
        }
      </div>

      {/* Filters and Table */}
      <CardTable />
    </div>
  )
}
