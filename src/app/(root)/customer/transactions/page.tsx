'use client'

import { Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { Transaction } from '@/types'

// Define transaction types for customer transactions
enum TransactionType {
  PURCHASE = 'PURCHASE',
  RECHARGE = 'RECHARGE', 
  REFUND = 'REFUND'
}

interface CustomerTransaction {
  id: string
  cardId: string
  customerId: string
  shopId?: string
  amount: number
  type: TransactionType
  pointsEarned: number
  creditDebited: number
  description: string
  timestamp: Date
  status: string
  receiptNumber?: string
  paymentMethod: string
  shopName?: string
  customer?: {
    id: string
    name: string
    email: string
    phone: string
  }
}
import { 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ArrowDownLeft,
  Calendar,
  CreditCard,
  ShoppingCart,
  TrendingUp,
  Wallet,
  RefreshCw
} from 'lucide-react'
import { format } from 'date-fns'

function CustomerTransactionsContent() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [transactions, setTransactions] = useState<CustomerTransaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>(searchParams?.get('filter') || '30days')
  const [stats, setStats] = useState({
    totalTransactions: 0,
    totalSpent: 0,
    totalEarned: 0,
    averageAmount: 0
  })

  useEffect(() => {
    // Bypass authentication for testing
    // if (status === 'loading') return
    // if (!session || (session.user as any)?.role !== 'USER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadTransactions()
  }, [dateFilter, typeFilter])

  const loadTransactions = async () => {
    try {
      setIsLoading(true)
      
      // Demo transaction data - will be replaced with API call
      const demoTransactions: CustomerTransaction[] = [
        {
          id: 'TXN-001',
          cardId: 'CARD-001',
          customerId: 'USER-001',
          shopId: 'SHOP-001',
          amount: 2500,
          type: TransactionType.PURCHASE,
          pointsEarned: 125,
          creditDebited: 2500,
          description: 'Jewelry purchase at Golden Jewellers',
          timestamp: new Date('2024-08-02T14:30:00'),
          status: 'COMPLETED',
          receiptNumber: 'RCP-001',
          paymentMethod: 'CARD',
          shopName: 'Golden Jewellers',
          customer: {
            id: 'USER-001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210'
          }
        },
        {
          id: 'TXN-002',
          cardId: 'CARD-001',
          customerId: 'USER-001',
          shopId: 'SHOP-002',
          amount: 1850,
          type: TransactionType.PURCHASE,
          pointsEarned: 92,
          creditDebited: 1850,
          description: 'Silver items at Silver Palace',
          timestamp: new Date('2024-08-01T16:45:00'),
          status: 'COMPLETED',
          receiptNumber: 'RCP-002',
          paymentMethod: 'CARD',
          shopName: 'Silver Palace',
          customer: {
            id: 'USER-001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210'
          }
        },
        {
          id: 'TXN-003',
          cardId: 'CARD-001',
          customerId: 'USER-001',
          shopId: 'SHOP-003',
          amount: 3000,
          type: TransactionType.RECHARGE,
          pointsEarned: 0,
          creditDebited: -3000,
          description: 'Card recharge online',
          timestamp: new Date('2024-07-31T10:15:00'),
          status: 'COMPLETED',
          receiptNumber: 'RCH-001',
          paymentMethod: 'UPI',
          shopName: 'Online Recharge',
          customer: {
            id: 'USER-001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210'
          }
        },
        {
          id: 'TXN-004',
          cardId: 'CARD-001',
          customerId: 'USER-001',
          shopId: 'SHOP-001',
          amount: 4200,
          type: TransactionType.PURCHASE,
          pointsEarned: 210,
          creditDebited: 4200,
          description: 'Premium collection at Golden Jewellers',
          timestamp: new Date('2024-07-29T11:20:00'),
          status: 'COMPLETED',
          receiptNumber: 'RCP-003',
          paymentMethod: 'CARD',
          shopName: 'Golden Jewellers',
          customer: {
            id: 'USER-001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210'
          }
        },
        {
          id: 'TXN-005',
          cardId: 'CARD-001',
          customerId: 'USER-001',
          shopId: 'SHOP-004',
          amount: 1500,
          type: TransactionType.PURCHASE,
          pointsEarned: 75,
          creditDebited: 1500,
          description: 'Accessories at Platinum Store',
          timestamp: new Date('2024-07-28T15:10:00'),
          status: 'COMPLETED',
          receiptNumber: 'RCP-004',
          paymentMethod: 'CARD',
          shopName: 'Platinum Store',
          customer: {
            id: 'USER-001',
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+91-9876543210'
          }
        }
      ]

      // Filter transactions based on date
      const now = new Date()
      const filteredByDate = demoTransactions.filter(transaction => {
        const transactionDate = new Date(transaction.timestamp)
        switch (dateFilter) {
          case 'today':
            return transactionDate.toDateString() === now.toDateString()
          case '7days':
            return transactionDate >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          case '30days':
            return transactionDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          case '90days':
            return transactionDate >= new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)
          default:
            return true
        }
      })

      // Filter by type
      const filteredByType = typeFilter === 'all' 
        ? filteredByDate 
        : filteredByDate.filter(t => t.type === typeFilter)

      setTransactions(filteredByType)

      // Calculate stats
      const purchaseTransactions = filteredByType.filter(t => t.type === TransactionType.PURCHASE)
      const rechargeTransactions = filteredByType.filter(t => t.type === TransactionType.RECHARGE)
      
      setStats({
        totalTransactions: filteredByType.length,
        totalSpent: purchaseTransactions.reduce((sum, t) => sum + t.amount, 0),
        totalEarned: rechargeTransactions.reduce((sum, t) => sum + t.amount, 0),
        averageAmount: filteredByType.length > 0 ? filteredByType.reduce((sum, t) => sum + t.amount, 0) / filteredByType.length : 0
      })

    } catch (error) {
      toast.error('Failed to load transactions')
    } finally {
      setIsLoading(false)
    }
  }

  const exportTransactions = () => {
    toast.success('Transaction report exported successfully!')
    // In real implementation, this would generate and download a CSV/PDF
  }

  const getTransactionIcon = (type: TransactionType) => {
    switch (type) {
      case TransactionType.PURCHASE:
        return <ShoppingCart className="h-4 w-4 text-red-500" />
      case TransactionType.RECHARGE:
        return <Wallet className="h-4 w-4 text-green-500" />
      case TransactionType.REFUND:
        return <RefreshCw className="h-4 w-4 text-blue-500" />
      default:
        return <CreditCard className="h-4 w-4 text-gray-500" />
    }
  }

  const getTransactionBadge = (type: TransactionType) => {
    switch (type) {
      case TransactionType.PURCHASE:
        return <Badge variant="destructive">Purchase</Badge>
      case TransactionType.RECHARGE:
        return <Badge variant="secondary">Recharge</Badge>
      case TransactionType.REFUND:
        return <Badge variant="outline">Refund</Badge>
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.shopName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.receiptNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading transactions...</p>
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
            <h1 className="text-3xl font-bold text-gray-900">Transaction History</h1>
            <p className="text-gray-600">View and manage all your card transactions</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={exportTransactions}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button onClick={() => router.push('/customer/dashboard')}>
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTransactions}</div>
              <p className="text-xs text-muted-foreground">
                In selected period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">₹{stats.totalSpent.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                On purchases
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recharged</CardTitle>
              <ArrowDownLeft className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹{stats.totalEarned.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Card recharges
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Amount</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.averageAmount.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground">
                Per transaction
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Transaction Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="PURCHASE">Purchases</SelectItem>
                  <SelectItem value="RECHARGE">Recharges</SelectItem>
                  <SelectItem value="REFUND">Refunds</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Time Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                  <SelectItem value="90days">Last 90 Days</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Table */}
        <Card>
          <CardHeader>
            <CardTitle>Transactions ({filteredTransactions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredTransactions.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Shop</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Points</TableHead>
                      <TableHead>Receipt</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {format(new Date(transaction.timestamp), 'MMM dd, yyyy')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {format(new Date(transaction.timestamp), 'hh:mm a')}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getTransactionIcon(transaction.type)}
                            {getTransactionBadge(transaction.type)}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs">
                            <p className="font-medium truncate">{transaction.description}</p>
                            <p className="text-sm text-gray-500">ID: {transaction.id}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{transaction.shopName}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className={`font-bold ${
                            transaction.type === TransactionType.RECHARGE 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            {transaction.type === TransactionType.RECHARGE ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          {transaction.pointsEarned > 0 ? (
                            <span className="text-green-600 font-medium">
                              +{transaction.pointsEarned} pts
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-600">{transaction.receiptNumber}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            {transaction.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <CreditCard className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h3>
                <p className="text-gray-600">
                  {searchTerm || typeFilter !== 'all' || dateFilter !== 'all' 
                    ? 'Try adjusting your filters or search terms'
                    : 'Your transactions will appear here when you make purchases or recharges'
                  }
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

export default function CustomerTransactions() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CustomerTransactionsContent />
    </Suspense>
  )
}