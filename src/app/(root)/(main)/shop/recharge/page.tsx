'use client'
import { useSearchParams } from 'next/navigation'
import { useEffect,useState } from 'react'
import { Recharge } from '@/components/shop-owner/recharge/recharge-card/recharge'

export default function ShopRecharge() {
  const searchParams = useSearchParams()
  const [cardNo, setCardNo] = useState('')

  useEffect(() => {
    const cardNoParam = searchParams.get('cardNo')
    if (cardNoParam) {
      setCardNo(cardNoParam)
    }
  }, [searchParams])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Card Recharge</h1>
        <p className="text-gray-600">Process card recharges and view history</p>
      </div>
      <Recharge cardNumber={cardNo} />
    </div>
  )
}
