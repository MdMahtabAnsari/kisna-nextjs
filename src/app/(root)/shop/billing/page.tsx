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
import { toast } from 'sonner'
import { 
  FileText, 
  Download, 
  Eye,
  Plus,
  Search,
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  Receipt,
  CreditCard
} from 'lucide-react'

interface Bill {
  id: string
  billNumber: string
  date: string
  customerName: string
  cardNumber: string
  items: Array<{
    name: string
    quantity: number
    price: number
    total: number
  }>
  subtotal: number
  pointsUsed: number
  pointsDiscount: number
  finalAmount: number
  status: 'PAID' | 'PENDING' | 'CANCELLED'
}

export default function ShopBilling() {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Demo billing data
  const demoBills: Bill[] = [
    {
      id: '1',
      billNumber: 'BILL-2024-001',
      date: '2024-07-30T14:30:00Z',
      customerName: 'Rajesh Kumar',
      cardNumber: 'KR001234',
      items: [
        { name: 'Grocery Items', quantity: 1, price: 450, total: 450 }
      ],
      subtotal: 450,
      pointsUsed: 50,
      pointsDiscount: 50,
      finalAmount: 400,
      status: 'PAID'
    },
    {
      id: '2',
      billNumber: 'BILL-2024-002',
      date: '2024-07-30T11:15:00Z',
      customerName: 'Priya Sharma',
      cardNumber: 'KR001235',
      items: [
        { name: 'Electronics', quantity: 1, price: 1200, total: 1200 }
      ],
      subtotal: 1200,
      pointsUsed: 0,
      pointsDiscount: 0,
      finalAmount: 1200,
      status: 'PAID'
    },
    {
      id: '3',
      billNumber: 'BILL-2024-003',
      date: '2024-07-29T16:45:00Z',
      customerName: 'Amit Patel',
      cardNumber: 'KR001236',
      items: [
        { name: 'Clothing', quantity: 2, price: 400, total: 800 }
      ],
      subtotal: 800,
      pointsUsed: 20,
      pointsDiscount: 20,
      finalAmount: 780,
      status: 'PAID'
    }
  ]

  const [filteredBills, setFilteredBills] = useState(demoBills)

  const handleFilter = () => {
    setIsLoading(true)
    setTimeout(() => {
      let results = demoBills

      // Filter by search term
      if (searchTerm) {
        results = results.filter(bill => 
          bill.billNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          bill.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          bill.cardNumber.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      // Filter by status
      if (statusFilter !== 'all') {
        results = results.filter(bill => bill.status === statusFilter.toUpperCase())
      }

      // Filter by date
      if (dateFilter !== 'all') {
        const now = new Date()
        const filterDate = new Date()
        
        switch (dateFilter) {
          case 'today':
            filterDate.setHours(0, 0, 0, 0)
            results = results.filter(b => new Date(b.date) >= filterDate)
            break
          case 'week':
            filterDate.setDate(now.getDate() - 7)
            results = results.filter(b => new Date(b.date) >= filterDate)
            break
          case 'month':
            filterDate.setMonth(now.getMonth() - 1)
            results = results.filter(b => new Date(b.date) >= filterDate)
            break
        }
      }

      setFilteredBills(results)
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

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PAID: { label: 'Paid', variant: 'default' as const, className: 'bg-green-500 hover:bg-green-600' },
      PENDING: { label: 'Pending', variant: 'outline' as const, className: 'border-yellow-500 text-yellow-700' },
      CANCELLED: { label: 'Cancelled', variant: 'destructive' as const, className: '' }
    }
    
    const config = statusConfig[status as keyof typeof statusConfig]
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    )
  }

  const getTotalRevenue = () => {
    return filteredBills.reduce((sum, bill) => sum + bill.finalAmount, 0)
  }

  const getTotalPointsUsed = () => {
    return filteredBills.reduce((sum, bill) => sum + bill.pointsUsed, 0)
  }

  const downloadBill = (bill: Bill) => {
    toast.success(`Downloading ${bill.billNumber}...`)
    // In a real implementation, this would generate and download a PDF
  }

  const viewBillDetails = (bill: Bill) => {
    toast.info(`Viewing details for ${bill.billNumber}`)
    // In a real implementation, this would open a detailed view
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">ERP Billing</h1>
            <p className="text-gray-600">Manage billing, invoices, and financial records</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Receipt className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Bills</p>
                  <p className="text-2xl font-bold">{filteredBills.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold">₹{getTotalRevenue().toLocaleString()}</p>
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
                  <p className="text-2xl font-bold">{getTotalPointsUsed()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Avg Bill Value</p>
                  <p className="text-2xl font-bold">₹{Math.round(getTotalRevenue() / filteredBills.length || 0)}</p>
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
              Filter Bills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Bill number, customer, card..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
                />
              </div>
              <div>
                <Label htmlFor="status-filter">Status</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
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
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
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
          </CardContent>
        </Card>

        {/* Bills Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Billing Records ({filteredBills.length} bills)</CardTitle>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bill Number</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Subtotal</TableHead>
                  <TableHead>Points Used</TableHead>
                  <TableHead>Final Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBills.map((bill) => (
                  <TableRow key={bill.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="font-medium">{bill.billNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{formatDate(bill.date)}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{bill.customerName}</p>
                        <div className="flex items-center">
                          <CreditCard className="h-3 w-3 mr-1 text-gray-400" />
                          <span className="text-xs text-gray-600">{bill.cardNumber}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">{bill.items.length} item(s)</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">₹{bill.subtotal.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      {bill.pointsUsed > 0 ? (
                        <span className="text-purple-600 font-medium">-{bill.pointsUsed} pts</span>
                      ) : (
                        <span className="text-gray-400">None</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-green-600">₹{bill.finalAmount.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>{getStatusBadge(bill.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => viewBillDetails(bill)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => downloadBill(bill)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredBills.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No billing records found</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Daily Report</h3>
              <p className="text-sm text-gray-600 mb-4">Generate today's sales and transaction report</p>
              <Button variant="outline" className="w-full">
                <FileText className="h-4 w-4 mr-2" />
                Generate Daily Report
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Monthly Statement</h3>
              <p className="text-sm text-gray-600 mb-4">Download complete monthly financial statement</p>
              <Button variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Download Statement
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <h3 className="font-medium mb-2">Tax Report</h3>
              <p className="text-sm text-gray-600 mb-4">Generate GST and tax compliance report</p>
              <Button variant="outline" className="w-full">
                <Receipt className="h-4 w-4 mr-2" />
                Generate Tax Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
