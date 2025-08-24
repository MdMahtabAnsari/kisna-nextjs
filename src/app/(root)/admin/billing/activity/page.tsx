'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {  Download, ArrowLeft } from 'lucide-react'
import { ActivityTable } from '@/components/billing/activity/activity-table'


export default function CardActivityPage() {
  const router = useRouter()




  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Card Activity Tracker</h1>
              <p className="text-sm text-gray-600">Track complete transaction and recharge history for any card</p>
            </div>
            <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => {}}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>

              <Button
                variant="default"
                onClick={() => router.push('/admin/billing')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Billing
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <ActivityTable />
      </main>
    </div>
  )
}
