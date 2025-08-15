'use client'

import { Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Store, Search, Calendar, Download, IndianRupee, ShoppingCart, TrendingUp, ArrowLeft } from 'lucide-react'

interface ShopTransaction {
  id: string
  cardNumber: string
  customerName: string
  userId: string
  productName: string
  productPrice: number
  creditDebited: number
  pointsEarned: number
  transactionDate: string
  status: string
}

interface ShopStats {
  totalRevenue: number
  totalTransactions: number
  avgTransactionValue: number
  totalCustomers: number
  revenueGrowth: number
  transactionGrowth: number
}

function ShopWiseBillingContent() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const [selectedShop, setSelectedShop] = useState('')
  const [selectedShopName, setSelectedShopName] = useState('')
  const [dateFilter, setDateFilter] = useState('today')
  const [searchTerm, setSearchTerm] = useState('')
  const [transactions, setTransactions] = useState<ShopTransaction[]>([])
  const [shopStats, setShopStats] = useState<ShopStats>({
    totalRevenue: 0,
    totalTransactions: 0,
    avgTransactionValue: 0,
    totalCustomers: 0,
    revenueGrowth: 0,
    transactionGrowth: 0
  })

  const shops = [
    { id: 'SH001', name: 'Sharma General Store' },
    { id: 'SH002', name: 'Modi Electronics' },
    { id: 'SH003', name: 'Verma Medical Store' },
    { id: 'SH004', name: 'Gupta Clothing' },
    { id: 'SH005', name: 'Kumar Grocery' },
    { id: 'SH006', name: 'Agarwal Sweets' }
  ]

  useEffect(() => {
    // Get shop from URL params
    const shopParam = searchParams.get('shop')
    const nameParam = searchParams.get('name')
    if (shopParam) {
      setSelectedShop(shopParam)
      setSelectedShopName(decodeURIComponent(nameParam || ''))
      loadShopData(shopParam)
    } else {
      setIsLoading(false)
    }
  }, [searchParams])

  useEffect(() => {
    if (selectedShop) {
      loadShopData(selectedShop)
    }
  }, [selectedShop, dateFilter])

  const loadShopData = async (shopId: string) => {
    setIsLoading(true)
    try {
      // Demo transactions for selected shop
      const demoTransactions: ShopTransaction[] = [
        {
          id: 'TXN001',
          cardNumber: 'KC240001',
          customerName: 'Rajesh Kumar',
          userId: 'RK001',
          productName: 'Rice 5kg',
          productPrice: 350.00,
          creditDebited: 350.00,
          pointsEarned: 35,
          transactionDate: '2024-08-02T14:30:00Z',
          status: 'SUCCESS'
        },
        {
          id: 'TXN002',
          cardNumber: 'KC240002',
          customerName: 'Priya Sharma',
          userId: 'PS002',
          productName: 'Mobile Charger',
          productPrice: 299.00,
          creditDebited: 299.00,
          pointsEarned: 29,
          transactionDate: '2024-08-02T13:15:00Z',
          status: 'SUCCESS'
        },
        {
          id: 'TXN003',
          cardNumber: 'KC240001',
          customerName: 'Rajesh Kumar',
          userId: 'RK001',
          productName: 'Wheat Flour 10kg',
          productPrice: 450.00,
          creditDebited: 450.00,
          pointsEarned: 45,
          transactionDate: '2024-08-02T11:45:00Z',
          status: 'SUCCESS'
        },
        {
          id: 'TXN004',
          cardNumber: 'KC240003',
          customerName: 'Amit Singh',
          userId: 'AS003',
          productName: 'Cooking Oil 1L',
          productPrice: 180.00,
          creditDebited: 180.00,
          pointsEarned: 18,
          transactionDate: '2024-08-01T16:20:00Z',
          status: 'SUCCESS'
        },
        {
          id: 'TXN005',
          cardNumber: 'KC240004',
          customerName: 'Sunita Devi',
          userId: 'SD004',
          productName: 'Tea Packets',
          productPrice: 120.00,
          creditDebited: 120.00,
          pointsEarned: 12,
          transactionDate: '2024-08-01T10:30:00Z',
          status: 'SUCCESS'
        }
      ]

      // Demo stats
      const demoStats: ShopStats = {
        totalRevenue: demoTransactions.reduce((sum, t) => sum + t.creditDebited, 0),
        totalTransactions: demoTransactions.length,
        avgTransactionValue: demoTransactions.reduce((sum, t) => sum + t.creditDebited, 0) / demoTransactions.length,
        totalCustomers: new Set(demoTransactions.map(t => t.userId)).size,
        revenueGrowth: 12.5,
        transactionGrowth: 8.3
      }

      setTransactions(demoTransactions)
      setShopStats(demoStats)
      setIsLoading(false)
    } catch (error) {
      toast.error('Failed to load shop data')
      setIsLoading(false)
    }
  }

  const handleShopChange = (shopId: string) => {
    const shop = shops.find(s => s.id === shopId)
    setSelectedShop(shopId)
    setSelectedShopName(shop?.name || '')
    if (shop) {
      router.push(`/admin/billing/shops?shop=${shopId}&name=${encodeURIComponent(shop.name)}`)
    }
  }

  const handleExport = () => {
    toast.success('Exporting shop billing data... (Demo)')
  }

  const filteredTransactions = transactions.filter(transaction =>
    transaction.cardNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    transaction.productName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Shop-wise Billing</h1>
              <p className="text-sm text-gray-600">
                {selectedShopName ? `Billing details for ${selectedShopName}` : 'Select a shop to view billing details'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {selectedShop && (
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
        {/* Shop Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Store className="h-5 w-5 mr-2" />
              Select Shop
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select value={selectedShop} onValueChange={handleShopChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a shop" />
                </SelectTrigger>
                <SelectContent>
                  {shops.map(shop => (
                    <SelectItem key={shop.id} value={shop.id}>
                      {shop.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedShop && (
                <>
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger>
                      <Calendar className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="7days">Last 7 Days</SelectItem>
                      <SelectItem value="30days">Last 30 Days</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search transactions..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {selectedShop && !isLoading && (
          <>
            {/* Shop Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <IndianRupee className="h-8 w-8 text-green-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold text-gray-900">₹{shopStats.totalRevenue.toFixed(2)}</p>
                      <p className="text-xs text-green-600 flex items-center mt-1">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +{shopStats.revenueGrowth}% from yesterday
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <ShoppingCart className="h-8 w-8 text-blue-600" />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Transactions</p>
                      <p className="text-2xl font-bold text-gray-900">{shopStats.totalTransactions}</p>
                      <p className="text-xs text-blue-600 flex items-center mt-1">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +{shopStats.transactionGrowth}% from yesterday
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-bold">₹</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Avg Transaction</p>
                      <p className="text-2xl font-bold text-gray-900">₹{shopStats.avgTransactionValue.toFixed(0)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center">
                    <div className="h-8 w-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-600 font-bold">#</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Unique Customers</p>
                      <p className="text-2xl font-bold text-gray-900">{shopStats.totalCustomers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Transactions Table */}
            <Card>
              <CardHeader>
                <CardTitle>Transaction History ({filteredTransactions.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Card Number</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Points</TableHead>
                        <TableHead>Date & Time</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTransactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">{transaction.id}</TableCell>
                          <TableCell>{transaction.cardNumber}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{transaction.customerName}</p>
                              <p className="text-sm text-gray-500">{transaction.userId}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{transaction.productName}</p>
                              <p className="text-sm text-gray-500">₹{transaction.productPrice.toFixed(2)}</p>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium text-red-600">
                            -₹{transaction.creditDebited.toFixed(2)}
                          </TableCell>
                          <TableCell className="font-medium text-green-600">
                            +{transaction.pointsEarned} pts
                          </TableCell>
                          <TableCell>
                            {new Date(transaction.transactionDate).toLocaleDateString('en-IN')} <br />
                            <span className="text-sm text-gray-500">
                              {new Date(transaction.transactionDate).toLocaleTimeString('en-IN')}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                              {transaction.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {filteredTransactions.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No transactions found for the selected criteria</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {!selectedShop && !isLoading && (
          <Card>
            <CardContent className="p-12 text-center">
              <Store className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Shop</h3>
              <p className="text-gray-600">Choose a shop from the dropdown above to view detailed billing information</p>
            </CardContent>
          </Card>
        )}

        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading shop billing data...</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default function ShopWiseBillingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ShopWiseBillingContent />
    </Suspense>
  )
}
