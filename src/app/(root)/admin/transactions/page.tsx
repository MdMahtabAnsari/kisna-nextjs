'use client'


import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Download, ArrowLeft} from 'lucide-react'
import { Stats } from '@/components/transection/stats'
import { TransectionTable } from '@/components/transection/transection-table'
import { Header } from '@/components/header'


export default function TransactionsPage() {

  const router = useRouter()



  const handleExport = () => {
    // In real implementation, this would generate and download a CSV/Excel file
    toast.success('Exporting transactions... (Demo)')
  }





  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}

      <Header
        title="All Transactions"
        subtitle="View and manage customer transactions"
        actions={[
          {
            label: "Export",
            onClick: handleExport,
            variant: "outline",
            icon: Download
          },
          {
            label: "Dashboard",
            onClick: () => router.push('/admin/dashboard'),
            icon: ArrowLeft
          }
        ]}
      />

      {/* Filters and Search */}

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Stats />

        {/* Stats Cards */}

        {/* Filters and Search */}


        {/* Transactions Table */}
        <TransectionTable />

        {/* Transaction Details Modal */}

      </div>
    </div>
  )
}
