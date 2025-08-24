'use client'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Transaction } from '@/components/shop-owner/transection/new-transection/transection'
import { ArrowLeft } from 'lucide-react'


export default function NewTransaction() {
  const router = useRouter()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Transaction</h1>
            <p className="text-gray-600">Process a new customer transaction</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Transaction />
      </div>
    </div>
  )
}
