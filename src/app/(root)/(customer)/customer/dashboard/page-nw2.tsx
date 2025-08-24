'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { CardStatus } from '@/types'
import { 
  CreditCard, 
  TrendingUp, 
  ShoppingCart, 
  Download,
  Plus,
  History,
  Wallet,
  Gift,
  DollarSign,
  FileText
} from 'lucide-react'

export default function CustomerDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<any>({
    cardPoints: 1500,
    cardStatus: 'ACTIVE',
    totalTransactions: 25,
    totalRecharge: 5000
  })

  useEffect(() => {
    // Temporarily bypass authentication for testing
    // if (status === 'loading') return

    // if (!session || (session.user as any)?.role !== 'USER') {
    //   router.push('/auth/signin')
    //   return
    // }

    setIsLoading(false)
  }, [])

  const loadStats = async () => {
    try {
      // Mock data for now - will be replaced with actual API calls
      setStats({
        cardPoints: 1250,
        totalTransactions: 45,
        totalRecharge: 5000,
        cardStatus: CardStatus.ACTIVE
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getCardStatusBadge = (status: CardStatus) => {
    switch (status) {
      case CardStatus.ACTIVE:
        return <Badge variant="default" className="bg-green-500">Active</Badge>
      case CardStatus.PENDING:
        return <Badge variant="secondary">Pending Approval</Badge>
      case CardStatus.BLOCKED:
        return <Badge variant="destructive">Blocked</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  // Temporarily bypass loading and authentication checks for testing
  // if (status === 'loading' || isLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-center">
  //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
  //         <p className="mt-4 text-gray-600">Loading dashboard...</p>
  //       </div>
  //     </div>
  //   )
  // }

  // if (!session || (session.user as any)?.role !== 'USER') {
  //   return null
  // }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
              <p className="text-sm text-gray-600">Kisna Reward Card System</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">Customer</Badge>
              {stats && getCardStatusBadge(stats.cardStatus)}
              <div className="text-sm text-gray-700">
                Welcome, {session?.user?.name || 'Customer'}
              </div>
              <Button 
                variant="outline" 
                onClick={() => router.push('/api/auth/signout')}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* My Card Info */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-white text-xl">My Kisna Reward Card</CardTitle>
                  <p className="text-blue-100">Card Number: KC****1234</p>
                </div>
                <CreditCard className="h-8 w-8 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-blue-100 text-sm">Available Points</p>
                  <p className="text-3xl font-bold">{stats?.cardPoints || 0}</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-100 text-sm">Card Holder</p>
                  <p className="text-lg font-medium">{session?.user?.name || 'Customer'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalTransactions || 0}</div>
              <p className="text-xs text-muted-foreground">
                Purchases made with your card
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Recharge</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats?.totalRecharge || 0}</div>
              <p className="text-xs text-muted-foreground">
                Total amount recharged
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Card Status</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats && getCardStatusBadge(stats.cardStatus)}
              </div>
              <p className="text-xs text-muted-foreground">
                Current card status
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Card Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/customer/recharge">
                <Button className="w-full" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Recharge My Card
                </Button>
              </Link>
              <Link href="/customer/card/download">
                <Button className="w-full" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Card PDF
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/customer/transactions">
                <Button className="w-full" variant="outline">
                  <History className="h-4 w-4 mr-2" />
                  View All Transactions
                </Button>
              </Link>
              <Link href="/customer/transactions?filter=7days">
                <Button className="w-full" variant="outline">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Last 7 Days
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recharge History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/customer/recharge-history">
                <Button className="w-full" variant="outline">
                  <Wallet className="h-4 w-4 mr-2" />
                  View Recharge History
                </Button>
              </Link>
              <Link href="/customer/activity-logs">
                <Button className="w-full" variant="outline">
                  <History className="h-4 w-4 mr-2" />
                  Activity Logs
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Purchases</CardTitle>
            </CardHeader>
            <CardContent>
              {stats?.cardStatus === CardStatus.ACTIVE ? (
                <div className="text-center text-gray-500 py-8">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No recent purchases</p>
                  <p className="text-sm">Your purchases will appear here</p>
                </div>
              ) : (
                <div className="text-center text-orange-600 py-8">
                  <CreditCard className="h-12 w-12 mx-auto mb-4" />
                  <p>Card pending approval</p>
                  <p className="text-sm">Contact admin to activate your card</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Points Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-gray-500 py-8">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No recent activity</p>
                <p className="text-sm">Points activity will appear here</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
