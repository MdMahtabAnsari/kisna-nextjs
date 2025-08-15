"use client";
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useState, useEffect } from 'react';
import {
  Users,
  CreditCard,
  Store,
  DollarSign,
  TrendingUp,
  Activity,
  PlusCircle,
  Download,
  BarChart3
} from 'lucide-react'
import { getUsersCountWithPercentageChange } from '@/lib/api/user';
import { UsersCountWithPercentageChangeSchema } from '@/lib/schema/api-response/user';
import { toast } from 'sonner';
import { Loader } from "@/components/loader";
import { ActiveCardsCountWithPercentageChangeSchema } from '@/lib/schema/api-response/card';
import { getActiveCardsCountWithPercentageChange } from '@/lib/api/card';
import { getShopsCountWithThisMonth } from '@/lib/api/shop';
import { ShopCountWithThisMonthSchema } from '@/lib/schema/api-response/shop';
import { getTransactionPercentageChange,getTodayTransactionCount,getTodayRevenue } from '@/lib/api/transection';
import { TransectionPercentageChangeSchema,TransectionCountTodaySchema,RevenueTodaySchema  } from '@/lib/schema/api-response/transection';
import { getRegistrationsToday } from '@/lib/api/registration';
import { TodayRegistrationsSchema } from '@/lib/schema/api-response/registration';
import { getTodayRechargeCount } from '@/lib/api/recharge';
import { TodayRechargeSchema } from '@/lib/schema/api-response/recharge';


export default function AdminDashboard() {
  const [userStats, setUserStats] = useState<UsersCountWithPercentageChangeSchema | null>(null);
  const [activeCardStats, setActiveCardStats] = useState<ActiveCardsCountWithPercentageChangeSchema | null>(null);
  const [shopStats, setShopStats] = useState<ShopCountWithThisMonthSchema | null>(null);
  const [transactionStats, setTransactionStats] = useState<TransectionPercentageChangeSchema | null>(null);
  const [todayRegistrations, setTodayRegistrations] = useState<TodayRegistrationsSchema | null>(null);
  const [todayTransactionCount, setTodayTransactionCount] = useState<TransectionCountTodaySchema | null>(null);
  const [todayRevenue, setTodayRevenue] = useState<RevenueTodaySchema | null>(null);
  const [todayRechargeCount, setTodayRechargeCount] = useState<TodayRechargeSchema | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  const fetchData = async () => {
    setLoading(true);
    const userStatusResponse = await getUsersCountWithPercentageChange();
    if (userStatusResponse.status === 'success') {
      setUserStats(userStatusResponse.data as UsersCountWithPercentageChangeSchema);
    }
    else {
      toast.error(userStatusResponse.message || 'Failed to fetch user statistics');
    }

    const activeCardStatusResponse = await getActiveCardsCountWithPercentageChange();
    if (activeCardStatusResponse.status === 'success') {
      setActiveCardStats(activeCardStatusResponse.data as ActiveCardsCountWithPercentageChangeSchema);
    }
    else {
      toast.error(activeCardStatusResponse.message || 'Failed to fetch active card statistics');
    }
    const shopStatusResponse = await getShopsCountWithThisMonth();
    if (shopStatusResponse.status === 'success') {
      setShopStats(shopStatusResponse.data as ShopCountWithThisMonthSchema);
    }
    else {
      toast.error(shopStatusResponse.message || 'Failed to fetch shop statistics');
    }
    const transactionStatusResponse = await getTransactionPercentageChange();
    if (transactionStatusResponse.status === 'success') {
      setTransactionStats(transactionStatusResponse.data as TransectionPercentageChangeSchema);
    }
    else {
      toast.error(transactionStatusResponse.message || 'Failed to fetch transaction statistics');
    }
    const todayRegistrationsResponse = await getRegistrationsToday();
    if (todayRegistrationsResponse.status === 'success') {
      setTodayRegistrations(todayRegistrationsResponse.data as TodayRegistrationsSchema);
    }
    else {
      toast.error(todayRegistrationsResponse.message || 'Failed to fetch today\'s registrations');
    }

    const todayTransactionCountResponse = await getTodayTransactionCount();
    if (todayTransactionCountResponse.status === 'success') {
      setTodayTransactionCount(todayTransactionCountResponse.data as TransectionCountTodaySchema);
    }
    else {
      toast.error(todayTransactionCountResponse.message || 'Failed to fetch today\'s transaction count');
    }

    const todayRevenueResponse = await getTodayRevenue();
    if (todayRevenueResponse.status === 'success') {
      setTodayRevenue(todayRevenueResponse.data as RevenueTodaySchema);
    }
    else {
      toast.error(todayRevenueResponse.message || 'Failed to fetch today\'s revenue');
    }

    const todayRechargeCountResponse = await getTodayRechargeCount();
    if (todayRechargeCountResponse.status === 'success') {
      setTodayRechargeCount(todayRechargeCountResponse.data as TodayRechargeSchema);
    }
    else {
      toast.error(todayRechargeCountResponse.message || 'Failed to fetch today\'s recharge count');
    }

    setLoading(false);
  };
  useEffect(() => {
    fetchData();
  }, []);


  if (loading || !userStats || !activeCardStats || !shopStats || !transactionStats || !todayRegistrations || !todayTransactionCount || !todayRevenue || !todayRechargeCount) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage and monitor the entire Kisna Reward System
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
          <Button>
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              {userStats.percentageChange}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cards</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCardStats.totalCards}</div>
            <p className="text-xs text-muted-foreground">
              {activeCardStats.percentageChange}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Partner Shops</CardTitle>
            <Store className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{shopStats.totalShops}</div>
            <p className="text-xs text-muted-foreground">
              {shopStats.thisMonthShops} new this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{transactionStats.totalRevenue}</div>
            <p className="text-xs text-muted-foreground">
              {transactionStats.percentageChange}% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/admin/cards')}>
          <CardHeader className="text-center pb-2">
            <CreditCard className="h-8 w-8 mx-auto text-blue-600" />
            <CardTitle className="text-sm">Manage Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground text-center">
              Issue, block, or update card information
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/admin/users')}>
          <CardHeader className="text-center pb-2">
            <Users className="h-8 w-8 mx-auto text-green-600" />
            <CardTitle className="text-sm">User Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground text-center">
              Manage users and shop owners
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/admin/recharge')}>
          <CardHeader className="text-center pb-2">
            <PlusCircle className="h-8 w-8 mx-auto text-purple-600" />
            <CardTitle className="text-sm">Recharge Cards</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground text-center">
              Process card recharge requests
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => router.push('/admin/reports')}>
          <CardHeader className="text-center pb-2">
            <BarChart3 className="h-8 w-8 mx-auto text-orange-600" />
            <CardTitle className="text-sm">Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground text-center">
              View detailed system reports
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & System Health */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="text-sm font-medium">New card issued</p>
                  <p className="text-xs text-muted-foreground">Card #1234-****-****-5678</p>
                </div>
                <Badge variant="outline">2 min ago</Badge>
              </div>

              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="text-sm font-medium">Shop registration</p>
                  <p className="text-xs text-muted-foreground">Golden Jewellers - Pending approval</p>
                </div>
                <Badge variant="secondary">5 min ago</Badge>
              </div>

              <div className="flex items-center justify-between py-2 border-b">
                <div>
                  <p className="text-sm font-medium">Large transaction</p>
                  <p className="text-xs text-muted-foreground">₹50,000 at Silver Palace</p>
                </div>
                <Badge variant="outline">15 min ago</Badge>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium">System backup</p>
                  <p className="text-xs text-muted-foreground">Daily backup completed</p>
                </div>
                <Badge variant="outline">1 hour ago</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Database Connection</span>
                <Badge className="bg-green-500 hover:bg-green-600">Healthy</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Payment Gateway</span>
                <Badge className="bg-green-500 hover:bg-green-600">Online</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">SMS Service</span>
                <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Email Service</span>
                <Badge className="bg-yellow-500 hover:bg-yellow-600">Warning</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Backup Service</span>
                <Badge className="bg-green-500 hover:bg-green-600">Running</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm">Server Load</span>
                <Badge variant="outline">42% CPU</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Summary</CardTitle>
          <CardDescription>
            Overview of today&apos;s key metrics and activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{todayRegistrations.totalRegistrations}</div>
              <p className="text-sm text-muted-foreground">New Registrations</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{todayTransactionCount.totalTransections}</div>
              <p className="text-sm text-muted-foreground">Transactions</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">₹{todayRevenue.totalRevenue}</div>
              <p className="text-sm text-muted-foreground">Revenue Generated</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{todayRechargeCount.totalRecharges}</div>
              <p className="text-sm text-muted-foreground">Cards Recharged</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

  )
}
