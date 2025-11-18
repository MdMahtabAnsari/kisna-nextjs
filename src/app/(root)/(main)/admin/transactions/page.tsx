'use client'
import { Stats } from '@/components/transection/stats'
import { TransectionTable } from '@/components/transection/transection-table'


export default function TransactionsPage() {






  return (
   <div className="space-y-6">
      {/* Header */}

      {/* Filters and Search */}

      {/* Stats Cards */}
      {/* <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8"> */}
        <Stats />

        {/* Stats Cards */}

        {/* Filters and Search */}


        {/* Transactions Table */}
        <TransectionTable />

        {/* Transaction Details Modal */}

      {/* </div> */}
    </div>
  )
}
