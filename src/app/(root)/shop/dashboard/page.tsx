'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { ShopOwnerDashboardStats, ShopStatus } from '@/types'
import Link from 'next/link'
import { 
  ShoppingCart, 
  CreditCard, 
  Users, 
  TrendingUp,
  Plus,
  Search,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react'

export default function ShopOwnerDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<ShopOwnerDashboardStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Temporarily bypass authentication for testing
    // if (status === 'loading') return

    // if (!session || (session.user as any)?.role !== 'SHOP_OWNER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      // Mock data for now - will be replaced with actual API calls
      setStats({
        todayTransactions: 25,
        todayRecharge: 5000,
        totalCards: 50,
        shopStatus: ShopStatus.RUNNING
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Temporarily bypass loading checks for testing
  // if (status === 'loading' || isLoading) {
  //   return (
  //     <DashboardLayout>
  //       <div className="flex items-center justify-center h-64">
  //         <div className="text-center">
  //           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
  //           <p className="mt-4 text-gray-600">Loading dashboard...</p>
  //         </div>
  //       </div>
  //     </DashboardLayout>
  //   )
  // }

  // Temporarily bypass role check for testing
  // if (!session || (session.user as any)?.role !== 'SHOP_OWNER') {
  //   return null
  // }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shop Dashboard</h1>
            <p className="text-gray-600">Today's Summary and Quick Actions</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge 
              variant={stats?.shopStatus === ShopStatus.RUNNING ? 'default' : 'destructive'}
              className={stats?.shopStatus === ShopStatus.RUNNING ? 'bg-green-500 hover:bg-green-600' : ''}
            >
              <div className="flex items-center space-x-1">
                {stats?.shopStatus === ShopStatus.RUNNING ? (
                  <CheckCircle className="h-3 w-3" />
                ) : (
                  <Clock className="h-3 w-3" />
                )}
                <span>{stats?.shopStatus === ShopStatus.RUNNING ? 'SHOP OPEN' : 'SHOP CLOSED'}</span>
              </div>
            </Badge>
          </div>
        </div>

        {/* Today's Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Transactions</CardTitle>
              <ShoppingCart className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats?.todayTransactions || 0}</div>
              <p className="text-xs text-muted-foreground">
                Transactions processed today
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Recharge</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">₹{stats?.todayRecharge || 0}</div>
              <p className="text-xs text-muted-foreground">
                Amount recharged today
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cards Under Shop</CardTitle>
              <CreditCard className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats?.totalCards || 0}</div>
              <p className="text-xs text-muted-foreground">
                Active customer cards
              </p>
            </CardContent>
          </Card>
          
          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Shop Status</CardTitle>
              <BarChart3 className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">
                {stats?.shopStatus === ShopStatus.RUNNING ? 'OPEN' : 'CLOSED'}
              </div>
              <p className="text-xs text-muted-foreground">
                Current operation status
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span>Customer Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/shop/customers/new">
                <Button className="w-full" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Customer
                </Button>
              </Link>
              <Link href="/shop/customers">
                <Button className="w-full" variant="outline">
                  <Users className="h-4 w-4 mr-2" />
                  View All Customers
                </Button>
              </Link>
              <Link href="/shop/customers/search">
                <Button className="w-full" variant="outline">
                  <Search className="h-4 w-4 mr-2" />
                  Search Cards
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-green-600" />
                <span>Card Operations</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/shop/recharge">
                <Button className="w-full" variant="outline">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Recharge Cards
                </Button>
              </Link>
              <Link href="/shop/recharge/history">
                <Button className="w-full" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Recharge History
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5 text-purple-600" />
                <span>Transactions & Billing</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/shop/transactions/new">
                <Button className="w-full" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  New Transaction
                </Button>
              </Link>
              <Link href="/shop/transactions">
                <Button className="w-full" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Transactions
                </Button>
              </Link>
              <Link href="/shop/billing">
                <Button className="w-full" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Daily Billing
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5" />
                <span>Recent Transactions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-gray-500 py-8">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="font-medium">No recent transactions</p>
                <p className="text-sm">Today's transactions will appear here</p>
                <Link href="/shop/transactions/new">
                  <Button className="mt-4" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Transaction
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Recent Recharges</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-gray-500 py-8">
                <CreditCard className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="font-medium">No recent recharges</p>
                <p className="text-sm">Today's recharges will appear here</p>
                <Link href="/shop/recharge">
                  <Button className="mt-4" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Process Recharge
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
