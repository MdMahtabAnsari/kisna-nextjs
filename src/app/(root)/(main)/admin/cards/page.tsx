'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { CardComponent, CardSkeleton } from '@/components/card/card'
import { getCardsCountWithStatusFilter } from '@/lib/api/card'
import {
  CreditCard,
  CheckCircle,
  Ban,
  Clock
} from 'lucide-react'
import { CardTable } from "@/components/card/card-table";

export default function CardsManagement() {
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
