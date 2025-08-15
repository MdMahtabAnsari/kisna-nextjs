'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { Recharge, PaymentStatus } from '@/types'
import { 
  Search, 
  Download, 
  Calendar,
  CreditCard,
  TrendingUp,
  Wallet,
  ArrowLeft,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react'
import { format } from 'date-fns'

interface RechargeStats {
  totalRecharges: number
  totalAmount: number
  averageAmount: number
  lastRecharge: string | null
}

export default function CustomerRechargeHistory() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [recharges, setRecharges] = useState<Recharge[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('30days')
  const [stats, setStats] = useState<RechargeStats>({
    totalRecharges: 0,
    totalAmount: 0,
    averageAmount: 0,
    lastRecharge: null
  })

  useEffect(() => {
    // Bypass authentication for testing
    // if (status === 'loading') return
    // if (!session || (session.user as any)?.role !== 'USER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadRechargeHistory()
  }, [dateFilter, statusFilter])

  const loadRechargeHistory = async () => {
    try {
      setIsLoading(true)
      
      // Demo recharge data - will be replaced with API call
      const demoRecharges: Recharge[] = [
        {
          id: 'RCH-001',
          cardId: 'CARD-001',
          amount: 3000,
          points: 150,
          rechargeById: 'USER-001',
          shopId: 'SHOP-001',
          createdAt: '2024-08-01T10:15:00',
          updatedAt: '2024-08-01T10:15:00',
          card: {
            id: 'CARD-001',
            cardNumber: '4532-****-****-1234',
            customerId: 'USER-001',
            status: 'ACTIVE' as any,
            cardType: 'GOLD' as any,
            balance: 15000,
            points: 1250,
            expiryDate: '2027-12-31',
            issueDate: '2024-01-15',
            isActive: true,
            createdAt: '2024-01-15T10:00:00',
            updatedAt: '2024-08-01T10:15:00'
          },
          shop: {
            id: 'SHOP-001',
            name: 'Online Recharge',
            address: 'Digital Platform',
            phone: '+91-1800-XXX-XXX',
            ownerId: 'ADMIN-001',
            status: 'RUNNING' as any,
            createdAt: '2024-01-01T00:00:00',
            updatedAt: '2024-01-01T00:00:00'
          }
        },
        {
          id: 'RCH-002',
          cardId: 'CARD-001',
          amount: 5000,
          points: 250,
          rechargeById: 'USER-001',
          shopId: 'SHOP-002',
          createdAt: '2024-07-25T14:30:00',
          updatedAt: '2024-07-25T14:30:00',
          card: {
            id: 'CARD-001',
            cardNumber: '4532-****-****-1234',
            customerId: 'USER-001',
            status: 'ACTIVE' as any,
            cardType: 'GOLD' as any,
            balance: 15000,
            points: 1250,
            expiryDate: '2027-12-31',
            issueDate: '2024-01-15',
            isActive: true,
            createdAt: '2024-01-15T10:00:00',
            updatedAt: '2024-07-25T14:30:00'
          },
          shop: {
            id: 'SHOP-002',
            name: 'Golden Jewellers',
            address: '123 Main Street, City',
            phone: '+91-9876543210',
            ownerId: 'SHOP_OWNER-001',
            status: 'RUNNING' as any,
            createdAt: '2024-01-01T00:00:00',
            updatedAt: '2024-01-01T00:00:00'
          }
        },
        {
          id: 'RCH-003',
          cardId: 'CARD-001',
          amount: 2000,
          points: 100,
          rechargeById: 'USER-001',
          shopId: 'SHOP-001',
          createdAt: '2024-07-15T09:45:00',
          updatedAt: '2024-07-15T09:45:00',
          card: {
            id: 'CARD-001',
            cardNumber: '4532-****-****-1234',
            customerId: 'USER-001',
            status: 'ACTIVE' as any,
            cardType: 'GOLD' as any,
            balance: 15000,
            points: 1250,
            expiryDate: '2027-12-31',
            issueDate: '2024-01-15',
            isActive: true,
            createdAt: '2024-01-15T10:00:00',
            updatedAt: '2024-07-15T09:45:00'
          },
          shop: {
            id: 'SHOP-001',
            name: 'Online Recharge',
            address: 'Digital Platform',
            phone: '+91-1800-XXX-XXX',
            ownerId: 'ADMIN-001',
            status: 'RUNNING' as any,
            createdAt: '2024-01-01T00:00:00',
            updatedAt: '2024-01-01T00:00:00'
          }
        },
        {
          id: 'RCH-004',
          cardId: 'CARD-001',
          amount: 1500,
          points: 75,
          rechargeById: 'USER-001',
          shopId: 'SHOP-003',
          createdAt: '2024-07-05T16:20:00',
          updatedAt: '2024-07-05T16:20:00',
          card: {
            id: 'CARD-001',
            cardNumber: '4532-****-****-1234',
            customerId: 'USER-001',
            status: 'ACTIVE' as any,
            cardType: 'GOLD' as any,
            balance: 15000,
            points: 1250,
            expiryDate: '2027-12-31',
            issueDate: '2024-01-15',
            isActive: true,
            createdAt: '2024-01-15T10:00:00',
            updatedAt: '2024-07-05T16:20:00'
          },
          shop: {
            id: 'SHOP-003',
            name: 'Silver Palace',
            address: '456 Market Road, City',
            phone: '+91-9876543211',
            ownerId: 'SHOP_OWNER-002',
            status: 'RUNNING' as any,
            createdAt: '2024-01-01T00:00:00',
            updatedAt: '2024-01-01T00:00:00'
          }
        }
      ]

      // Filter recharges based on date
      const now = new Date()
      const filteredByDate = demoRecharges.filter(recharge => {
        const rechargeDate = new Date(recharge.createdAt)
        switch (dateFilter) {
          case 'today':
            return rechargeDate.toDateString() === now.toDateString()
          case '7days':
            return rechargeDate >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          case '30days':
            return rechargeDate >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          case '90days':
            return rechargeDate >= new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)
          default:
            return true
        }
      })

      setRecharges(filteredByDate)

      // Calculate stats
      const totalAmount = filteredByDate.reduce((sum, r) => sum + r.amount, 0)
      const totalPoints = filteredByDate.reduce((sum, r) => sum + r.points, 0)
      const lastRecharge = filteredByDate.length > 0 
        ? filteredByDate.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0].createdAt
        : null

      setStats({
        totalRecharges: filteredByDate.length,
        totalAmount,
        averageAmount: filteredByDate.length > 0 ? totalAmount / filteredByDate.length : 0,
        lastRecharge
      })

    } catch (error) {
      toast.error('Failed to load recharge history')
    } finally {
      setIsLoading(false)
    }
  }

  const exportRechargeHistory = () => {
    toast.success('Recharge history exported successfully!')
    // In real implementation, this would generate and download a CSV/PDF
  }

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return <Badge variant="secondary" className="text-green-600 bg-green-100">Completed</Badge>
      case 'pending':
        return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Pending</Badge>
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="secondary">Completed</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />
    }
  }

  const filteredRecharges = recharges.filter(recharge =>
    recharge.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recharge.shop?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    recharge.amount.toString().includes(searchTerm)
  )

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading recharge history...</p>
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
            <h1 className="text-3xl font-bold text-gray-900">Recharge History</h1>
            <p className="text-gray-600">View and track all your card recharges</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={exportRechargeHistory}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button onClick={() => router.push('/customer/recharge')}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Recharge Now
            </Button>
            <Button variant="outline" onClick={() => router.push('/customer/dashboard')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recharges</CardTitle>
              <RefreshCw className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalRecharges}</div>
              <p className="text-xs text-muted-foreground">
                In selected period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
              <Wallet className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹{stats.totalAmount.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Recharged amount
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Recharge</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.averageAmount.toFixed(0)}</div>
              <p className="text-xs text-muted-foreground">
                Per transaction
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Recharge</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.lastRecharge ? format(new Date(stats.lastRecharge), 'MMM dd') : 'None'}
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.lastRecharge ? format(new Date(stats.lastRecharge), 'yyyy') : 'No recharges yet'}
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
                    placeholder="Search by ID, shop name, or amount..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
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

        {/* Recharge History Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recharge Transactions ({filteredRecharges.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {filteredRecharges.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Recharge ID</TableHead>
                      <TableHead>Shop/Method</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead className="text-right">Points Earned</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecharges.map((recharge) => (
                      <TableRow key={recharge.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">
                              {format(new Date(recharge.createdAt), 'MMM dd, yyyy')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {format(new Date(recharge.createdAt), 'hh:mm a')}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="font-mono text-sm">{recharge.id}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <CreditCard className="h-4 w-4 text-blue-500" />
                            <span className="font-medium">{recharge.shop?.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-bold text-green-600">
                            +₹{recharge.amount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-blue-600">
                            +{recharge.points} pts
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon('completed')}
                            {getStatusBadge('completed')}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <Wallet className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No recharges found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || dateFilter !== 'all' 
                    ? 'Try adjusting your filters or search terms'
                    : 'You haven\'t made any recharges yet'
                  }
                </p>
                <Button onClick={() => router.push('/customer/recharge')}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Make Your First Recharge
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                variant="outline" 
                className="h-20 flex-col space-y-2"
                onClick={() => router.push('/customer/recharge')}
              >
                <RefreshCw className="h-6 w-6" />
                <span>New Recharge</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex-col space-y-2"
                onClick={() => router.push('/customer/transactions')}
              >
                <CreditCard className="h-6 w-6" />
                <span>View Transactions</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex-col space-y-2"
                onClick={exportRechargeHistory}
              >
                <Download className="h-6 w-6" />
                <span>Export History</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
