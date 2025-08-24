'use client'
import {useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ShopTransactionTable } from '@/components/billing/shop/shop-table'


export default function ShopWiseBillingContent() {
  const searchParams = useSearchParams()
  const [shopId, setShopId] = useState<string | undefined>(undefined)
  const [, setName] = useState<string | undefined>(undefined)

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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Shop Selection */}
        <ShopTransactionTable shopId={shopId} />
      </main>
    </div>
  )
}

