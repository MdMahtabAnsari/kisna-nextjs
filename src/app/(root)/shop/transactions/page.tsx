'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Transaction } from '@/types'
import { 
  ShoppingCart, 
  CreditCard, 
  Search,
  Filter,
  Download,
  RefreshCw,
  Calendar,
  DollarSign,
  TrendingUp,
  Plus,
  Eye
} from 'lucide-react'
import Link from 'next/link'

export default function ShopTransactions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Demo transaction data
  const demoTransactions: (Transaction & { cardNumber: string, customerName: string })[] = [
    {
      id: '1',
      cardId: '1',
      cardNumber: 'KR001234',
      customerName: 'Rajesh Kumar',
      productName: 'Grocery Items',
      productPrice: 450.00,
      pointsUsed: 50,
      shopId: 'shop1',
      userId: '1',
      createdAt: '2024-07-30T14:30:00Z',
      updatedAt: '2024-07-30T14:30:00Z'
    },
    {
      id: '2',
      cardId: '2',
      cardNumber: 'KR001235',
      customerName: 'Priya Sharma',
      productName: 'Electronics Purchase',
      productPrice: 1200.00,
      pointsUsed: 0,
      shopId: 'shop1',
      userId: '2',
      createdAt: '2024-07-30T11:15:00Z',
      updatedAt: '2024-07-30T11:15:00Z'
    },
    {
      id: '3',
      cardId: '3',
      cardNumber: 'KR001236',
      customerName: 'Amit Patel',
      productName: 'Clothing',
      productPrice: 800.00,
      pointsUsed: 20,
      shopId: 'shop1',
      userId: '3',
      createdAt: '2024-07-29T16:45:00Z',
      updatedAt: '2024-07-29T16:45:00Z'
    },
    {
      id: '4',
      cardId: '1',
      cardNumber: 'KR001234',
      customerName: 'Rajesh Kumar',
      productName: 'Pharmacy Items',
      productPrice: 250.00,
      pointsUsed: 25,
      shopId: 'shop1',
      userId: '1',
      createdAt: '2024-07-29T09:20:00Z',
      updatedAt: '2024-07-29T09:20:00Z'
    },
    {
      id: '5',
      cardId: '4',
      cardNumber: 'KR001237',
      customerName: 'Sunita Gupta',
      productName: 'Home Essentials',
      productPrice: 600.00,
      pointsUsed: 10,
      shopId: 'shop1',
      userId: '4',
      createdAt: '2024-07-28T13:10:00Z',
      updatedAt: '2024-07-28T13:10:00Z'
    }
  ]

  const [filteredTransactions, setFilteredTransactions] = useState(demoTransactions)

  const handleFilter = () => {
    setIsLoading(true)
    setTimeout(() => {
      let results = demoTransactions

      // Filter by search term
      if (searchTerm) {
        results = results.filter(transaction => 
          transaction.cardNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.productName.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      // Filter by date
      if (dateFilter !== 'all') {
        const now = new Date()
        const filterDate = new Date()
        
        switch (dateFilter) {
          case 'today':
            filterDate.setHours(0, 0, 0, 0)
            results = results.filter(t => new Date(t.createdAt) >= filterDate)
            break
          case 'week':
            filterDate.setDate(now.getDate() - 7)
            results = results.filter(t => new Date(t.createdAt) >= filterDate)
            break
          case 'month':
            filterDate.setMonth(now.getMonth() - 1)
            results = results.filter(t => new Date(t.createdAt) >= filterDate)
            break
        }
      }

      setFilteredTransactions(results)
      setIsLoading(false)
    }, 500)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getTotalAmount = () => {
    return filteredTransactions.reduce((sum, transaction) => sum + transaction.productPrice, 0)
  }

  const getTotalPointsUsed = () => {
    return filteredTransactions.reduce((sum, transaction) => sum + transaction.pointsUsed, 0)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Transactions</h1>
            <p className="text-gray-600">View and manage customer transactions</p>
          </div>
          <Link href="/shop/transactions/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Transaction
            </Button>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Transactions</p>
                  <p className="text-2xl font-bold">{filteredTransactions.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Sales</p>
                  <p className="text-2xl font-bold">₹{getTotalAmount().toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Points Redeemed</p>
                  <p className="text-2xl font-bold">{getTotalPointsUsed().toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Avg Transaction</p>
                  <p className="text-2xl font-bold">₹{Math.round(getTotalAmount() / filteredTransactions.length || 0)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Card number, customer, or product..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
                />
              </div>
              <div>
                <Label htmlFor="date-filter">Date Range</Label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last 7 Days</SelectItem>
                    <SelectItem value="month">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleFilter} disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Filtering...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Apply Filters
                    </>
                  )}
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('')
                  setDateFilter('all')
                  setFilteredTransactions(demoTransactions)
                }}
              >
                Clear Filters
              </Button>
              {filteredTransactions.length > 0 && (
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Transactions
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Transaction History Table */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History ({filteredTransactions.length} records)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Card/Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Points Used</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-sm">{formatDate(transaction.createdAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-2 text-blue-500" />
                          <span className="font-medium">{transaction.cardNumber}</span>
                        </div>
                        <span className="text-sm text-gray-600">{transaction.customerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{transaction.productName}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-green-600">₹{transaction.productPrice.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      {transaction.pointsUsed > 0 ? (
                        <span className="font-medium text-purple-600">-{transaction.pointsUsed} pts</span>
                      ) : (
                        <span className="text-gray-400">No points</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                        Completed
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredTransactions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No transactions found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
