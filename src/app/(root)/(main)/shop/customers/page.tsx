'use client'

// import { Button } from '@/components/ui/button'
// import Link from 'next/link'
import { CardComponent, CardSkeleton } from '@/components/card/card'
import {
  CreditCard,
  CheckCircle,
  // Plus,
  Ban,
  Clock
} from 'lucide-react'
import { CardTable } from '@/components/shop-owner/card/card-table'
import {api} from '@/trpc/react';

export default function ShopCustomers() {

  const{data:totalCardCountData,isPending:totalCardCountLoading,error:totalCardCountError}=api.shopOwner.card.getFilteredCardsCount.useQuery({});
  const{data:activeCardCountData,isPending:activeCardCountLoading,error:activeCardCountError}=api.shopOwner.card.getFilteredCardsCount.useQuery({status:'ACTIVE'});
  const{data:pendingCardCountData,isPending:pendingCardCountLoading,error:pendingCardCountError}=api.shopOwner.card.getFilteredCardsCount.useQuery({status:'PENDING'});
  const{data:blockedCardCountData,isPending:blockedCardCountLoading,error:blockedCardCountError}=api.shopOwner.card.getFilteredCardsCount.useQuery({status:'BLOCKED'});



  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600">View and manage customer cards under your shop</p>
        </div>
        <div className="flex items-center space-x-3">
          {/* <Link href="/shop/customers/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Customer
            </Button>
          </Link> */}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">

        {
          totalCardCountLoading || totalCardCountError ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Total Cards"
              icon={<CreditCard className="h-6 w-6 text-primary" />}
              value={totalCardCountData.totalCards }
            />
          )
        }
        {
          activeCardCountLoading || activeCardCountError ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Active Cards"
              icon={<CheckCircle className="h-6 w-6 text-green-600" />}
              value={activeCardCountData.totalCards}
            />
          )
        }
        {
          pendingCardCountLoading || pendingCardCountError ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Pending Cards"
              icon={<Clock className="h-6 w-6 text-yellow-600" />}
              value={pendingCardCountData.totalCards}
            />
          )
        }
        {
          blockedCardCountLoading || blockedCardCountError ? (
            <CardSkeleton />
          ) : (
            <CardComponent
              title="Blocked Cards"
              icon={<Ban className="h-6 w-6 text-red-600" />}
              value={blockedCardCountData.totalCards}
            />
          )
        }
      </div>

      <CardTable />
    </div>
  )
}
