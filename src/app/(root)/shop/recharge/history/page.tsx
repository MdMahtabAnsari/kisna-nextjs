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
import { Recharge } from '@/types'
import { 
  History, 
  CreditCard, 
  Search,
  Filter,
  Download,
  RefreshCw,
  Calendar,
  DollarSign,
  TrendingUp
} from 'lucide-react'

export default function RechargeHistory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  // Demo recharge history data
  const demoRecharges: (Recharge & { cardNumber: string, customerName: string })[] = [
    {
      id: '1',
      cardId: '1',
      cardNumber: 'KR001234',
      customerName: 'Rajesh Kumar',
      amount: 1000,
      points: 100,
      rechargeById: 'shop1',
      shopId: 'shop1',
      createdAt: '2024-07-30T10:30:00Z',
      updatedAt: '2024-07-30T10:30:00Z'
    },
    {
      id: '2',
      cardId: '2',
      cardNumber: 'KR001235',
      customerName: 'Priya Sharma',
      amount: 2000,
      points: 200,
      rechargeById: 'shop1',
      shopId: 'shop1',
      createdAt: '2024-07-29T15:45:00Z',
      updatedAt: '2024-07-29T15:45:00Z'
    },
    {
      id: '3',
      cardId: '3',
      cardNumber: 'KR001236',
      customerName: 'Amit Patel',
      amount: 500,
      points: 50,
      rechargeById: 'shop1',
      shopId: 'shop1',
      createdAt: '2024-07-28T09:15:00Z',
      updatedAt: '2024-07-28T09:15:00Z'
    },
    {
      id: '4',
      cardId: '1',
      cardNumber: 'KR001234',
      customerName: 'Rajesh Kumar',
      amount: 1500,
      points: 150,
      rechargeById: 'shop1',
      shopId: 'shop1',
      createdAt: '2024-07-27T14:20:00Z',
      updatedAt: '2024-07-27T14:20:00Z'
    },
    {
      id: '5',
      cardId: '4',
      cardNumber: 'KR001237',
      customerName: 'Sunita Gupta',
      amount: 800,
      points: 80,
      rechargeById: 'shop1',
      shopId: 'shop1',
      createdAt: '2024-07-26T11:30:00Z',
      updatedAt: '2024-07-26T11:30:00Z'
    }
  ]

  const [filteredRecharges, setFilteredRecharges] = useState(demoRecharges)

  const handleFilter = () => {
    setIsLoading(true)
    setTimeout(() => {
      let results = demoRecharges

      // Filter by search term
      if (searchTerm) {
        results = results.filter(recharge => 
          recharge.cardNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          recharge.customerName.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      // Filter by date
      if (dateFilter !== 'all') {
        const now = new Date()
        const filterDate = new Date()
        
        switch (dateFilter) {
          case 'today':
            filterDate.setHours(0, 0, 0, 0)
            results = results.filter(r => new Date(r.createdAt) >= filterDate)
            break
          case 'week':
            filterDate.setDate(now.getDate() - 7)
            results = results.filter(r => new Date(r.createdAt) >= filterDate)
            break
          case 'month':
            filterDate.setMonth(now.getMonth() - 1)
            results = results.filter(r => new Date(r.createdAt) >= filterDate)
            break
        }
      }

      setFilteredRecharges(results)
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
    return filteredRecharges.reduce((sum, recharge) => sum + recharge.amount, 0)
  }

  const getTotalPoints = () => {
    return filteredRecharges.reduce((sum, recharge) => sum + recharge.points, 0)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recharge History</h1>
          <p className="text-gray-600">View and manage card recharge transactions</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <History className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Recharges</p>
                  <p className="text-2xl font-bold">{filteredRecharges.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Amount</p>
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
                  <p className="text-sm text-gray-600">Total Points</p>
                  <p className="text-2xl font-bold">{getTotalPoints().toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Avg per Day</p>
                  <p className="text-2xl font-bold">₹{Math.round(getTotalAmount() / 30).toLocaleString()}</p>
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
              Filter Recharges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Card number or customer name..."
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
                  setFilteredRecharges(demoRecharges)
                }}
              >
                Clear Filters
              </Button>
              {filteredRecharges.length > 0 && (
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export History
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recharge History Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recharge History ({filteredRecharges.length} records)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Card Number</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Points Added</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecharges.map((recharge) => (
                  <TableRow key={recharge.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-sm">{formatDate(recharge.createdAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        <CreditCard className="h-4 w-4 mr-2 text-blue-500" />
                        <span className="font-medium">{recharge.cardNumber}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{recharge.customerName}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-green-600">₹{recharge.amount.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium text-purple-600">+{recharge.points} pts</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                        Completed
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredRecharges.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No recharge records found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
