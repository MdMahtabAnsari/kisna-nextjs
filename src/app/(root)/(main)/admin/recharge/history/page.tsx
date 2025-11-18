import { Stats } from '@/components/recharge/stats'
import { RechargeTable } from '@/components/recharge/recharge-table'



export default function RechargeHistoryPage() {



  return (
    <div className="space-y-6">
      {/* Header */}
      {/* Stats */}
        <Stats />
    
      <RechargeTable />

    </div>
  )
}
