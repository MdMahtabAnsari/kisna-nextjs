'use client'

import { useEffect, useState } from 'react'
// import { Button } from '@/components/ui/button'
// import Link from 'next/link'
import { toast } from 'sonner'
import { getCardsCountWithStatusFilter } from '@/lib/api/shop-owner/card'
import { CardComponent, CardSkeleton } from '@/components/card/card'
import {
  CreditCard,
  CheckCircle,
  // Plus,
  Ban,
  Clock
} from 'lucide-react'
import { CardTable } from '@/components/shop-owner/card/card-table'

export default function ShopCustomers() {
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

      {/* Search and Filters */}
      {/* <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5" />
            <span>Search Customers & Cards</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search by card number, customer name, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card> */}

      {/* Cards Table */}
      {/* <Card>
        <CardHeader>
          <CardTitle>Customer Cards ({filteredCards.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredCards.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Card Number</TableHead>
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Card Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead>Points</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCards.map((card) => (
                  <TableRow key={card.id}>
                    <TableCell className="font-mono text-sm">
                      {card.cardNumber}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{card.customer?.name}</p>
                        <p className="text-sm text-gray-500">{card.customer?.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{card.customer?.phone}</TableCell>
                    <TableCell>
                      <Badge className={getCardTypeBadgeColor(card.cardType)}>
                        {card.cardType}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(card.status)}>
                        {card.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      ₹{card.balance?.toLocaleString() || 0}
                    </TableCell>
                    <TableCell className="font-semibold text-green-600">
                      {card.points || 0}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Link href={`/shop/customers/${card.id}`}>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </Link>
                        <Link href={`/shop/recharge?cardId=${card.id}`}>
                          <Button variant="outline" size="sm">
                            <Wallet className="h-4 w-4 mr-1" />
                            Recharge
                          </Button>
                        </Link>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12">
              <Users className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm ? 'No matching customers found' : 'No customers yet'}
              </h3>
              <p className="text-gray-500 mb-6">
                {searchTerm
                  ? 'Try adjusting your search terms'
                  : 'Start by adding your first customer to begin managing their cards'
                }
              </p>
              {!searchTerm && (
                <Link href="/shop/customers/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Customer
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card> */}

      <CardTable />
    </div>
  )
}
