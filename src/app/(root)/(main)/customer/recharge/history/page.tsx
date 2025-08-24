'use client'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Stats } from '@/components/customer/recharge/stats'
import { RechargeTable } from '@/components/customer/recharge/recharge-table'
import { 
  Download, 
  CreditCard,
  // ArrowLeft,
  RefreshCw,
} from 'lucide-react'


export default function CustomerRechargeHistory() {
  const router = useRouter()

  return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Recharge History</h1>
            <p className="text-gray-600">View and track all your card recharges</p>
          </div>
          {/* <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={() => {}}>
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
          </div> */}
        </div>

        {/* Stats Cards */}
        <Stats />

        <RechargeTable/>
       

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
                onClick={() => {}}
              >
                <Download className="h-6 w-6" />
                <span>Export History</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
  )
}
