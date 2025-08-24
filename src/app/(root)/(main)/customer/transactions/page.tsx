// 'use client'

// import { useRouter} from 'next/navigation'
// import { Button } from '@/components/ui/button'


import { Stats } from '@/components/customer/transection/stats'
import { TransectionTable } from '@/components/customer/transection/transection-table'
// import { toast } from 'sonner'
// import { Download } from 'lucide-react'





export default function CustomerTransactionsContent() {
  // const router = useRouter()



  // const exportTransactions = () => {
  //   toast.success('Transaction report exported successfully!')
  //   // In real implementation, this would generate and download a CSV/PDF
  // }

  return (
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Transaction History</h1>
            <p className="text-gray-600">View and manage all your card transactions</p>
          </div>
          {/* <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={exportTransactions}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button onClick={() => router.push('/customer/dashboard')}>
              Back to Dashboard
            </Button>
          </div> */}
        </div>

        {/* Stats Cards */}
       <Stats/>

        <TransectionTable/>
        
      </div>
  )
}

