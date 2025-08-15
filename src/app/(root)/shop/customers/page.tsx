'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Card as CardType, User, CardStatus, CardType as CardTypeEnum, Role, UserStatus } from '@/types'
import { Search, CreditCard, Users, Plus, Eye, Wallet } from 'lucide-react'
import Link from 'next/link'

export default function ShopCustomers() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [cards, setCards] = useState<CardType[]>([])
  const [filteredCards, setFilteredCards] = useState<CardType[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    // Temporarily bypass authentication for testing
    // if (status === 'loading') return

    // if (!session || (session.user as any)?.role !== 'SHOP_OWNER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadCards()
  }, [session, status, router])

  useEffect(() => {
    const filtered = cards.filter(card => 
      card.cardNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.customer?.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCards(filtered)
  }, [searchTerm, cards])

  const loadCards = async () => {
    try {
      // Mock data - replace with API call to get cards for this shop
      const mockCards: CardType[] = [
        {
          id: '1',
          cardNumber: '1234567890123456',
          customerId: 'customer1',
          customer: {
            id: 'customer1',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210',
            userId: 'john123',
            password: '',
            role: Role.USER,
            status: UserStatus.APPROVED,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
          },
          status: CardStatus.ACTIVE,
          cardType: CardTypeEnum.GOLD,
          balance: 5000,
          points: 2500,
          expiryDate: '2025-12-31',
          issueDate: '2024-01-01',
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z'
        },
        {
          id: '2',
          cardNumber: '2345678901234567',
          customerId: 'customer2',
          customer: {
            id: 'customer2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+91-9876543211',
            userId: 'jane123',
            password: '',
            role: Role.USER,
            status: UserStatus.APPROVED,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
          },
          status: CardStatus.ACTIVE,
          cardType: CardTypeEnum.SILVER,
          balance: 3000,
          points: 1500,
          expiryDate: '2025-12-31',
          issueDate: '2024-01-01',
          isActive: true,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z'
        }
      ]
      setCards(mockCards)
      setFilteredCards(mockCards)
    } catch (error) {
      console.error('Error loading cards:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusBadgeVariant = (status: CardStatus) => {
    switch (status) {
      case CardStatus.ACTIVE:
        return 'default'
      case CardStatus.BLOCKED:
        return 'destructive'
      case CardStatus.EXPIRED:
        return 'outline'
      default:
        return 'secondary'
    }
  }

  const getCardTypeBadgeColor = (type: CardTypeEnum) => {
    switch (type) {
      case CardTypeEnum.GOLD:
        return 'bg-yellow-500 hover:bg-yellow-600'
      case CardTypeEnum.SILVER:
        return 'bg-gray-500 hover:bg-gray-600'
      case CardTypeEnum.PLATINUM:
        return 'bg-purple-500 hover:bg-purple-600'
      default:
        return 'bg-blue-500 hover:bg-blue-600'
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading customers...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
            <p className="text-gray-600">View and manage customer cards under your shop</p>
          </div>
          <div className="flex items-center space-x-3">
            <Link href="/shop/customers/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add New Customer
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cards</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cards.length}</div>
              <p className="text-xs text-muted-foreground">
                Cards under your shop
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Cards</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {cards.filter(card => card.status === CardStatus.ACTIVE).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ₹{cards.reduce((sum, card) => sum + (card.balance || 0), 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Combined balance
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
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
        </Card>

        {/* Cards Table */}
        <Card>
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
        </Card>
      </div>
    </DashboardLayout>
  )
}
