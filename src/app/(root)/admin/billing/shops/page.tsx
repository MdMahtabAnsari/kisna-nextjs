'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {  Download, ArrowLeft } from 'lucide-react'
import { ShopTransactionTable } from '@/components/billing/shop/shop-table'


export default function ShopWiseBillingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [shopId, setShopId] = useState<string | undefined>(undefined)
  const [name, setName] = useState<string | undefined>(undefined)

  useEffect(() => {
    const id = searchParams.get('shopId')
    const shopName = searchParams.get('name')
    if (id) {
      setShopId(id)
    }
    if(shopName) {
      setName(shopName)
    }
  }, [searchParams])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Shop-wise Billing</h1>
              <p className="text-sm text-gray-600">
                {name ? `Billing details for ${name}` : 'Select a shop to view billing details'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {shopId && (
                <Button
                  variant="outline"
                  onClick={()=>{}}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              )}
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
        {/* Shop Selection */}
        <ShopTransactionTable shopId={shopId} />
      </main>
    </div>
  )
}

