'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Recharge } from '@/components/recharge/recharge-card/recharge'
import { ArrowLeft } from 'lucide-react'



export default function RechargeCardsPage() {
  const router = useRouter()


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Recharge Cards</h1>
              <p className="text-sm text-gray-600">Add balance and points to customer cards</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/recharge/history')}
              >
                View History
              </Button>
              <Button onClick={() => router.push('/admin/dashboard')}>
                <ArrowLeft />
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Recharge />
      </main>
    </div>
  )
}
