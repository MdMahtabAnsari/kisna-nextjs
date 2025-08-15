'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Card as CardType, Recharge } from '@/types'
import { 
  CreditCard, 
  Plus,
  Calendar,
  CircleDollarSign,
  History,
  CheckCircle,
  Wallet,
  TrendingUp
} from 'lucide-react'
import { toast } from 'sonner'

export default function CustomerRecharge() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [myCard, setMyCard] = useState<CardType | null>(null)
  const [recharges, setRecharges] = useState<Recharge[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [rechargeForm, setRechargeForm] = useState({
    amount: '',
    points: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (status === 'loading') return

    if (!session || (session.user as any)?.role !== 'USER') {
      router.push('/auth/signin')
      return
    }

    loadData()
  }, [session, status, router])

  const loadData = async () => {
    setIsLoading(true)
    try {
      // Load user's card
      const cardsResponse = await fetch('/api/cards')
      if (cardsResponse.ok) {
        const cardsData = await cardsResponse.json()
        const userCards = cardsData.cards?.filter((card: CardType) => 
          card.customerId === (session?.user as any).id
        ) || []
        
        if (userCards.length > 0) {
          setMyCard(userCards[0]) // Assuming one card per customer
        }
      }

      // Load user's recharge history
      const rechargeResponse = await fetch('/api/recharge')
      if (rechargeResponse.ok) {
        const rechargeData = await rechargeResponse.json()
        const userRecharges = rechargeData.recharges?.filter((recharge: Recharge) => 
          recharge.card?.customerId === (session?.user as any).id
        ) || []
        setRecharges(userRecharges)
      }
    } catch (error) {
      console.error('Error loading data:', error)
      toast.error('Failed to load data')
    } finally {
      setIsLoading(false)
    }
  }

  const calculatePoints = (amount: number) => {
    // Simple calculation: 1 rupee = 1 point
    // You can customize this logic
    return Math.floor(amount)
  }

  const handleAmountChange = (amount: string) => {
    setRechargeForm(prev => ({ 
      ...prev, 
      amount,
      points: amount ? calculatePoints(parseFloat(amount)).toString() : ''
    }))
  }

  const handleRecharge = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!myCard) {
      toast.error('No card found for recharge')
      return
    }

    const amount = parseFloat(rechargeForm.amount)
    const points = parseFloat(rechargeForm.points)

    if (amount <= 0) {
      toast.error('Amount must be greater than 0')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch('/api/recharge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardNumber: myCard.cardNumber,
          amount,
          points,
          // For customer recharge, we might need to handle payment gateway integration
          paymentMethod: 'self_recharge'
        })
      })

      if (response.ok) {
        const data = await response.json()
        toast.success(`Recharge successful! New card balance: ${data.newCardPoints} points`)
        setRechargeForm({ amount: '', points: '' })
        loadData()
      } else {
        const errorData = await response.json()
        toast.error(errorData.error || 'Failed to process recharge')
      }
    } catch (error) {
      toast.error('An error occurred while processing recharge')
    } finally {
      setIsProcessing(false)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading recharge...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!myCard) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No Card Found</h2>
            <p className="text-gray-600 mb-4">You don't have a card yet or it's not activated.</p>
            <p className="text-sm text-gray-500">Please contact an admin to get your card activated.</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Recharge Your Card</h1>
          <p className="text-gray-600">Add points to your Kisna Reward Card</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card Info & Recharge Form */}
          <div className="space-y-6">
            {/* Card Info */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">Your Kisna Card</h3>
                    <p className="text-blue-100">Current Balance</p>
                  </div>
                  <CreditCard className="h-8 w-8 text-blue-200" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-100 text-sm">Card Number</p>
                    <p className="font-mono text-lg">{myCard.cardNumber}</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Points Balance</p>
                    <p className="text-2xl font-bold">{myCard.points}</p>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Card Type</p>
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {myCard.cardType}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-blue-100 text-sm">Status</p>
                    <Badge className="bg-green-500 hover:bg-green-600">
                      {myCard.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recharge Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wallet className="h-5 w-5" />
                  <span>Recharge Card</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRecharge} className="space-y-4">
                  <div>
                    <Label htmlFor="amount">Recharge Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      min="1"
                      value={rechargeForm.amount}
                      onChange={(e) => handleAmountChange(e.target.value)}
                      placeholder="Enter amount to recharge"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="points">Points to be Added</Label>
                    <Input
                      id="points"
                      type="number"
                      value={rechargeForm.points}
                      placeholder="Points will be calculated automatically"
                      readOnly
                      className="bg-gray-50"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      1 Rupee = 1 Point
                    </p>
                  </div>
                  
                  {/* Quick Amount Buttons */}
                  <div>
                    <Label>Quick Amounts</Label>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {[100, 200, 500, 1000].map(amount => (
                        <Button
                          key={amount}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleAmountChange(amount.toString())}
                        >
                          ₹{amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={isProcessing || !rechargeForm.amount}
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Recharge ₹{rechargeForm.amount || '0'}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Stats & Info */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Recharges</p>
                      <p className="text-2xl font-bold text-blue-600">{recharges.length}</p>
                    </div>
                    <CircleDollarSign className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Amount</p>
                      <p className="text-2xl font-bold text-green-600">
                        ₹{recharges.reduce((sum, r) => sum + (r.amount || 0), 0)}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Info */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">How Recharge Works</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• 1 Rupee = 1 Reward Point</li>
                    <li>• Instant credit to your card</li>
                    <li>• Use points for purchases at partner stores</li>
                    <li>• Secure payment gateway integration</li>
                  </ul>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-2">Payment Methods</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Credit/Debit Cards</li>
                    <li>• UPI Payments</li>
                    <li>• Net Banking</li>
                    <li>• Digital Wallets</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recharge History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5" />
              <span>Your Recharge History</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recharges.length === 0 ? (
              <div className="text-center py-8">
                <CircleDollarSign className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="font-medium text-gray-900">No recharges yet</p>
                <p className="text-gray-500">Your recharge history will appear here</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Points Added</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Transaction ID</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recharges.map((recharge) => (
                    <TableRow key={recharge.id}>
                      <TableCell>
                        <div className="flex items-center text-sm">
                          <Calendar className="h-3 w-3 mr-1 text-gray-400" />
                          {new Date(recharge.createdAt).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-green-600">
                          ₹{recharge.amount}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-blue-600">
                          +{recharge.points} pts
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-500 hover:bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Success
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {recharge.id.slice(0, 8)}...
                        </code>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
