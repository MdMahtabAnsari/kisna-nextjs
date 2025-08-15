'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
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

export default function CustomerDashboardNew() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') return

    if (!session || (session.user as any)?.role !== 'USER') {
      router.push('/auth/signin')
      return
    }

    setIsLoading(false)
  }, [session, status, router])

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's your Kisna Reward Card overview
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => router.push('/customer/recharge')}>
              <Plus className="mr-2 h-4 w-4" />
              Recharge Card
            </Button>
            <Button variant="outline" onClick={() => router.push('/customer/card/download')}>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Card Overview */}
        <Card className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-white">Gold Reward Card</CardTitle>
                <p className="text-yellow-100">Active • Expires: 12/2025</p>
              </div>
              <CreditCard className="h-8 w-8 text-yellow-100" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-sm text-yellow-100">Card Number</div>
              <div className="text-2xl font-mono">1234-****-****-5678</div>
              <div className="flex justify-between items-center pt-4">
                <div>
                  <div className="text-sm text-yellow-100">Available Balance</div>
                  <div className="text-2xl font-bold">₹5,250</div>
                </div>
                <div>
                  <div className="text-sm text-yellow-100">Reward Points</div>
                  <div className="text-2xl font-bold">1,250</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹12,450</div>
              <p className="text-xs text-muted-foreground">
                +8.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">
                +3 this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Points Earned</CardTitle>
              <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,250</div>
              <p className="text-xs text-muted-foreground">
                +125 this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saved Amount</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹625</div>
              <p className="text-xs text-muted-foreground">
                Through rewards
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/customer/recharge')}>
            <CardHeader className="text-center pb-2">
              <Plus className="h-8 w-8 mx-auto text-blue-600" />
              <CardTitle className="text-sm">Recharge Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground text-center">
                Add money to your card balance
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/customer/transactions')}>
            <CardHeader className="text-center pb-2">
              <History className="h-8 w-8 mx-auto text-green-600" />
              <CardTitle className="text-sm">View Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground text-center">
                Check your transaction history
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/customer/card/download')}>
            <CardHeader className="text-center pb-2">
              <FileText className="h-8 w-8 mx-auto text-purple-600" />
              <CardTitle className="text-sm">Download PDF</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground text-center">
                Get your card details as PDF
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/customer/settings')}>
            <CardHeader className="text-center pb-2">
              <CreditCard className="h-8 w-8 mx-auto text-orange-600" />
              <CardTitle className="text-sm">Card Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground text-center">
                Manage your card preferences
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Rewards Info */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="h-5 w-5" />
                Recent Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b">
                  <div>
                    <p className="text-sm font-medium">Golden Jewellers</p>
                    <p className="text-xs text-muted-foreground">Purchase • Today, 2:30 PM</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">-₹2,500</div>
                    <div className="text-xs text-green-600">+125 points</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b">
                  <div>
                    <p className="text-sm font-medium">Card Recharge</p>
                    <p className="text-xs text-muted-foreground">Online • Yesterday, 10:15 AM</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-green-600">+₹3,000</div>
                    <div className="text-xs text-muted-foreground">Recharge</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b">
                  <div>
                    <p className="text-sm font-medium">Silver Palace</p>
                    <p className="text-xs text-muted-foreground">Purchase • 2 days ago</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">-₹1,850</div>
                    <div className="text-xs text-green-600">+92 points</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium">Platinum Store</p>
                    <p className="text-xs text-muted-foreground">Purchase • 3 days ago</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">-₹4,200</div>
                    <div className="text-xs text-green-600">+210 points</div>
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <Button variant="outline" className="w-full" onClick={() => router.push('/customer/transactions')}>
                  View All Transactions
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Rewards & Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Gift className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-800">Gold Member Benefits</span>
                  </div>
                  <ul className="text-xs text-yellow-700 space-y-1">
                    <li>• 5% cashback on all purchases</li>
                    <li>• 1 point = ₹0.50 value</li>
                    <li>• Exclusive gold member discounts</li>
                    <li>• Priority customer support</li>
                  </ul>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Points to next tier</span>
                    <Badge variant="outline">250 points to Platinum</Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress to Platinum</span>
                      <span>83%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '83%'}}></div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-2">
                  <Button variant="outline" className="w-full" onClick={() => router.push('/customer/rewards')}>
                    Learn More About Rewards
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
