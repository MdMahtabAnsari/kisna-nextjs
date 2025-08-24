'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShopStatusEnum } from '@/lib/schema/shop'
import Link from 'next/link'
import { Stats } from '@/components/shop-owner/dsahboard/stats'
import {
  ShoppingCart,
  CreditCard,
  Users,
  Plus,
  Search,
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react'

export default function ShopOwnerDashboard() {
  const [stats, setStats] = useState<ShopStatusEnum | null>(null);

  const onStatusChange = (status: ShopStatusEnum) => {
    setStats(status);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shop Dashboard</h1>
          <p className="text-gray-600">Today&apos;s Summary and Quick Actions</p>
        </div>
        {stats !== null && (
          <div className="flex items-center space-x-3">
            <Badge
              variant={stats === "RUNNING" ? 'default' : 'destructive'}
              className={`flex items-center space-x-1 ${stats === "RUNNING" ? 'bg-green-500 hover:bg-green-600' : ''}`}
            >
              {stats === "RUNNING" ? (
                <CheckCircle className="h-3 w-3" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
              <span>{stats === "RUNNING" ? 'SHOP OPEN' : 'SHOP CLOSED'}</span>
            </Badge>
          </div>
        )
        }
      </div>

      {/* Today's Stats */}
      <Stats statusOnChange={onStatusChange} />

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
              <p className="text-sm">Today&apos;s transactions will appear here</p>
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
              <p className="text-sm">Today&apos;s recharges will appear here</p>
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
  )
}
