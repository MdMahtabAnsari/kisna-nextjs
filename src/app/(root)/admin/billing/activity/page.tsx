'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { CreditCard, Search, Download, Calendar, ArrowLeft, Activity, TrendingUp, Wallet, ShoppingCart } from 'lucide-react'

interface CardActivity {
  id: string
  type: 'TRANSACTION' | 'RECHARGE'
  cardNumber: string
  amount: number
  points: number
  description: string
  shopName?: string
  date: string
  status: 'SUCCESS' | 'FAILED' | 'PENDING'
}

interface CardInfo {
  cardNumber: string
  customerName: string
  userId: string
  currentBalance: number
  currentPoints: number
  totalSpent: number
  totalRecharged: number
  lastActivity: string
  status: 'ACTIVE' | 'BLOCKED' | 'PENDING'
}

export default function CardActivityPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [searchCardNumber, setSearchCardNumber] = useState('')
  const [dateFilter, setDateFilter] = useState('30days')
  const [activityFilter, setActivityFilter] = useState('all')
  const [cardInfo, setCardInfo] = useState<CardInfo | null>(null)
  const [activities, setActivities] = useState<CardActivity[]>([])

  const searchCard = async () => {
    if (!searchCardNumber.trim()) {
      toast.error('Please enter a card number')
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Demo card data
      const demoCardInfo: Record<string, CardInfo> = {
        'KC240001': {
          cardNumber: 'KC240001',
          customerName: 'Rajesh Kumar',
          userId: 'RK001',
          currentBalance: 2500.00,
          currentPoints: 450,
          totalSpent: 15600.00,
          totalRecharged: 18100.00,
          lastActivity: '2024-08-02T14:30:00Z',
          status: 'ACTIVE'
        },
        'KC240002': {
          cardNumber: 'KC240002',
          customerName: 'Priya Sharma',
          userId: 'PS002',
          currentBalance: 1800.00,
          currentPoints: 320,
          totalSpent: 8900.00,
          totalRecharged: 10700.00,
          lastActivity: '2024-08-02T13:15:00Z',
          status: 'ACTIVE'
        },
        'KC240003': {
          cardNumber: 'KC240003',
          customerName: 'Amit Singh',
          userId: 'AS003',
          currentBalance: 500.00,
          currentPoints: 50,
          totalSpent: 6200.00,
          totalRecharged: 6700.00,
          lastActivity: '2024-07-20T16:20:00Z',
          status: 'BLOCKED'
        }
      }

      const demoActivities: Record<string, CardActivity[]> = {
        'KC240001': [
          {
            id: 'ACT001',
            type: 'TRANSACTION',
            cardNumber: 'KC240001',
            amount: -350.00,
            points: 35,
            description: 'Rice 5kg',
            shopName: 'Sharma General Store',
            date: '2024-08-02T14:30:00Z',
            status: 'SUCCESS'
          },
          {
            id: 'ACT002',
            type: 'RECHARGE',
            cardNumber: 'KC240001',
            amount: 1000.00,
            points: 100,
            description: 'Card recharge by Admin',
            date: '2024-08-02T10:30:00Z',
            status: 'SUCCESS'
          },
          {
            id: 'ACT003',
            type: 'TRANSACTION',
            cardNumber: 'KC240001',
            amount: -450.00,
            points: 45,
            description: 'Wheat Flour 10kg',
            shopName: 'Sharma General Store',
            date: '2024-08-01T16:45:00Z',
            status: 'SUCCESS'
          },
          {
            id: 'ACT004',
            type: 'TRANSACTION',
            cardNumber: 'KC240001',
            amount: -120.00,
            points: 12,
            description: 'Notebook Set',
            shopName: 'Jain Book Store',
            date: '2024-07-30T09:15:00Z',
            status: 'SUCCESS'
          }
        ],
        'KC240002': [
          {
            id: 'ACT005',
            type: 'TRANSACTION',
            cardNumber: 'KC240002',
            amount: -299.00,
            points: 29,
            description: 'Mobile Charger',
            shopName: 'Modi Electronics',
            date: '2024-08-02T13:15:00Z',
            status: 'SUCCESS'
          },
          {
            id: 'ACT006',
            type: 'RECHARGE',
            cardNumber: 'KC240002',
            amount: 500.00,
            points: 50,
            description: 'UPI recharge by Shop Owner',
            date: '2024-08-01T09:15:00Z',
            status: 'SUCCESS'
          }
        ],
        'KC240003': [
          {
            id: 'ACT007',
            type: 'TRANSACTION',
            cardNumber: 'KC240003',
            amount: -450.00,
            points: 45,
            description: 'T-Shirt',
            shopName: 'Gupta Clothing',
            date: '2024-07-20T16:20:00Z',
            status: 'SUCCESS'
          }
        ]
      }

      if (demoCardInfo[searchCardNumber] && demoActivities[searchCardNumber]) {
        setCardInfo(demoCardInfo[searchCardNumber])
        setActivities(demoActivities[searchCardNumber])
        toast.success('Card found successfully')
      } else {
        setCardInfo(null)
        setActivities([])
        toast.error('Card not found')
      }
    } catch (error) {
      toast.error('Failed to search card')
    } finally {
      setIsLoading(false)
    }
  }

  const handleExport = () => {
    if (!cardInfo) {
      toast.error('Please search for a card first')
      return
    }
    toast.success(`Exporting activity for ${cardInfo.cardNumber}... (Demo)`)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <Badge className="bg-green-500">Active</Badge>
      case 'BLOCKED':
        return <Badge variant="destructive">Blocked</Badge>
      case 'PENDING':
        return <Badge variant="secondary">Pending</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getActivityBadge = (type: string) => {
    return type === 'TRANSACTION' 
      ? <Badge variant="outline" className="text-red-600 border-red-200">Transaction</Badge>
      : <Badge variant="outline" className="text-green-600 border-green-200">Recharge</Badge>
  }

  const filteredActivities = activities.filter(activity => {
    if (activityFilter === 'transactions') return activity.type === 'TRANSACTION'
    if (activityFilter === 'recharges') return activity.type === 'RECHARGE'
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Card Activity Tracker</h1>
              <p className="text-sm text-gray-600">Track complete transaction and recharge history for any card</p>
            </div>
            <div className="flex items-center space-x-4">
              {cardInfo && (
                <Button
                  variant="outline"
                  onClick={handleExport}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => router.push('/admin/billing')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Billing
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Card Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Search Card
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <div className="flex-1">
                <Input
                  placeholder="Enter card number (KC240001, KC240002, KC240003)"
                  value={searchCardNumber}
                  onChange={(e) => setSearchCardNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && searchCard()}
                />
              </div>
              <Button
                onClick={searchCard}
                disabled={isLoading}
              >
                {isLoading ? 'Searching...' : 'Search'}
              </Button>
            </div>
            
            <div className="mt-4 text-center text-sm text-gray-500">
              <p>Demo Card Numbers to try:</p>
              <div className="mt-2 flex justify-center space-x-4">
                {['KC240001', 'KC240002', 'KC240003'].map(cardNum => (
                  <button
                    key={cardNum}
                    onClick={() => {
                      setSearchCardNumber(cardNum)
                      setTimeout(() => searchCard(), 100)
                    }}
                    className="text-blue-600 hover:underline px-2 py-1 border rounded"
                  >
                    {cardNum}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Card Information */}
        {cardInfo && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Card Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Card Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-600">Card Number</label>
                        <p className="font-medium">{cardInfo.cardNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Status</label>
                        <div className="mt-1">
                          {getStatusBadge(cardInfo.status)}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Customer</label>
                        <p className="font-medium">{cardInfo.customerName}</p>
                        <p className="text-sm text-gray-500">{cardInfo.userId}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Last Activity</label>
                        <p className="font-medium">
                          {new Date(cardInfo.lastActivity).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Card Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Card Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <Wallet className="h-8 w-8 mx-auto mb-2 text-green-600" />
                      <p className="text-sm text-gray-600">Current Balance</p>
                      <p className="text-xl font-bold text-green-600">₹{cardInfo.currentBalance.toFixed(2)}</p>
                    </div>
                    <div className="text-center">
                      <div className="h-8 w-8 mx-auto mb-2 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-sm">P</span>
                      </div>
                      <p className="text-sm text-gray-600">Current Points</p>
                      <p className="text-xl font-bold text-blue-600">{cardInfo.currentPoints} pts</p>
                    </div>
                    <div className="text-center">
                      <ShoppingCart className="h-8 w-8 mx-auto mb-2 text-red-600" />
                      <p className="text-sm text-gray-600">Total Spent</p>
                      <p className="text-xl font-bold text-red-600">₹{cardInfo.totalSpent.toFixed(2)}</p>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                      <p className="text-sm text-gray-600">Total Recharged</p>
                      <p className="text-xl font-bold text-purple-600">₹{cardInfo.totalRecharged.toFixed(2)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Activity Filters */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-40">
                      <Calendar className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Last 7 Days</SelectItem>
                      <SelectItem value="30days">Last 30 Days</SelectItem>
                      <SelectItem value="90days">Last 90 Days</SelectItem>
                      <SelectItem value="all">All Time</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={activityFilter} onValueChange={setActivityFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Activities</SelectItem>
                      <SelectItem value="transactions">Transactions Only</SelectItem>
                      <SelectItem value="recharges">Recharges Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Activity History */}
            <Card>
              <CardHeader>
                <CardTitle>Activity History ({filteredActivities.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Shop</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredActivities.map((activity) => (
                        <TableRow key={activity.id}>
                          <TableCell>
                            {new Date(activity.date).toLocaleDateString('en-IN')} <br />
                            <span className="text-sm text-gray-500">
                              {new Date(activity.date).toLocaleTimeString('en-IN')}
                            </span>
                          </TableCell>
                          <TableCell>
                            {getActivityBadge(activity.type)}
                          </TableCell>
                          <TableCell className="font-medium">
                            {activity.description}
                          </TableCell>
                          <TableCell className="text-sm">
                            {activity.shopName || '-'}
                          </TableCell>
                          <TableCell className={`font-medium ${
                            activity.amount > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {activity.amount > 0 ? '+' : ''}₹{Math.abs(activity.amount).toFixed(2)}
                          </TableCell>
                          <TableCell className="font-medium text-blue-600">
                            {activity.points > 0 ? '+' : ''}{activity.points} pts
                          </TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                              {activity.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {filteredActivities.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No activities found for the selected criteria</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {!cardInfo && !isLoading && (
          <Card>
            <CardContent className="p-12 text-center">
              <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for a Card</h3>
              <p className="text-gray-600">Enter a card number above to view complete activity history</p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
