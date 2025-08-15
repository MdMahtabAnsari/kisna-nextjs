'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Wallet, Search, CreditCard, User, Plus, ArrowRight, AlertCircle } from 'lucide-react'

interface CardInfo {
  cardNumber: string
  userName: string
  userId: string
  currentBalance: number
  currentPoints: number
  status: string
}

export default function RechargeCardsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCard, setSelectedCard] = useState<CardInfo | null>(null)
  const [rechargeAmount, setRechargeAmount] = useState('')
  const [rechargeMethod, setRechargeMethod] = useState('cash')
  const [pointsToAdd, setPointsToAdd] = useState('')
  const [transactionNote, setTransactionNote] = useState('')

  // Get card number from URL params
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const cardParam = urlParams.get('card')
    if (cardParam) {
      setSearchTerm(cardParam)
      handleCardSearch(cardParam)
    }
  }, [])

  const handleCardSearch = async (cardNumber: string) => {
    if (!cardNumber.trim()) {
      toast.error('Please enter a card number')
      return
    }

    setIsLoading(true)
    try {
      // Demo card data
      const demoCards: Record<string, CardInfo> = {
        'KC240001': {
          cardNumber: 'KC240001',
          userName: 'Rajesh Kumar',
          userId: 'RK001',
          currentBalance: 2500.00,
          currentPoints: 450,
          status: 'ACTIVE'
        },
        'KC240002': {
          cardNumber: 'KC240002',
          userName: 'Priya Sharma',
          userId: 'PS002',
          currentBalance: 1800.00,
          currentPoints: 320,
          status: 'ACTIVE'
        },
        'KC240003': {
          cardNumber: 'KC240003',
          userName: 'Amit Singh',
          userId: 'AS003',
          currentBalance: 500.00,
          currentPoints: 50,
          status: 'BLOCKED'
        }
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      if (demoCards[cardNumber]) {
        setSelectedCard(demoCards[cardNumber])
        toast.success('Card found successfully')
      } else {
        setSelectedCard(null)
        toast.error('Card not found')
      }
    } catch (error) {
      toast.error('Failed to search card')
    } finally {
      setIsLoading(false)
    }
  }

  const calculatePoints = (amount: number) => {
    // 1 point per ₹10 spent
    return Math.floor(amount / 10)
  }

  const handleRecharge = async () => {
    if (!selectedCard) {
      toast.error('Please select a card first')
      return
    }

    if (!rechargeAmount || parseFloat(rechargeAmount) <= 0) {
      toast.error('Please enter a valid recharge amount')
      return
    }

    const amount = parseFloat(rechargeAmount)
    const points = pointsToAdd ? parseInt(pointsToAdd) : calculatePoints(amount)

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In real implementation, this would call recharge API
      console.log('Processing recharge:', {
        cardNumber: selectedCard.cardNumber,
        amount,
        points,
        method: rechargeMethod,
        note: transactionNote,
        newBalance: selectedCard.currentBalance + amount,
        newPoints: selectedCard.currentPoints + points
      })

      // Update selected card balance locally for demo
      setSelectedCard(prev => prev ? {
        ...prev,
        currentBalance: prev.currentBalance + amount,
        currentPoints: prev.currentPoints + points
      } : null)

      toast.success(`Card recharged successfully! Added ₹${amount} and ${points} points`)
      
      // Reset form
      setRechargeAmount('')
      setPointsToAdd('')
      setTransactionNote('')
    } catch (error) {
      toast.error('Failed to recharge card')
    } finally {
      setIsLoading(false)
    }
  }

  const predefinedAmounts = [100, 200, 500, 1000, 2000, 5000]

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
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                Find Card
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardSearch">Card Number</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="cardSearch"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Enter card number (KC240001)"
                      onKeyPress={(e) => e.key === 'Enter' && handleCardSearch(searchTerm)}
                    />
                    <Button
                      onClick={() => handleCardSearch(searchTerm)}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Searching...' : 'Search'}
                    </Button>
                  </div>
                </div>

                <div className="text-center text-sm text-gray-500">
                  <p>Demo Card Numbers to try:</p>
                  <div className="mt-2 flex flex-wrap gap-2 justify-center">
                    {['KC240001', 'KC240002', 'KC240003'].map(cardNum => (
                      <button
                        key={cardNum}
                        onClick={() => {
                          setSearchTerm(cardNum)
                          handleCardSearch(cardNum)
                        }}
                        className="text-blue-600 hover:underline px-2 py-1 border rounded"
                      >
                        {cardNum}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card Information */}
          {selectedCard && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Card Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm text-gray-600">Card Number</Label>
                      <p className="font-medium">{selectedCard.cardNumber}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Status</Label>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                        selectedCard.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {selectedCard.status}
                      </span>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">Customer Name</Label>
                      <p className="font-medium">{selectedCard.userName}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-gray-600">User ID</Label>
                      <p className="font-medium">{selectedCard.userId}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <Label className="text-sm text-gray-600">Current Balance</Label>
                      <p className="text-2xl font-bold text-green-600">₹{selectedCard.currentBalance.toFixed(2)}</p>
                    </div>
                    <div className="text-center">
                      <Label className="text-sm text-gray-600">Current Points</Label>
                      <p className="text-2xl font-bold text-blue-600">{selectedCard.currentPoints} pts</p>
                    </div>
                  </div>

                  {selectedCard.status !== 'ACTIVE' && (
                    <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <span className="text-red-700 text-sm">
                        This card is {selectedCard.status.toLowerCase()}. Recharge may not be allowed.
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recharge Form */}
        {selectedCard && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Wallet className="h-5 w-5 mr-2" />
                Recharge Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Amount Selection */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="rechargeAmount">Recharge Amount (₹)</Label>
                    <Input
                      id="rechargeAmount"
                      type="number"
                      value={rechargeAmount}
                      onChange={(e) => setRechargeAmount(e.target.value)}
                      placeholder="Enter amount"
                      min="1"
                      step="0.01"
                    />
                  </div>

                  <div>
                    <Label>Quick Amount Selection</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {predefinedAmounts.map(amount => (
                        <Button
                          key={amount}
                          variant="outline"
                          size="sm"
                          onClick={() => setRechargeAmount(amount.toString())}
                          className="text-sm"
                        >
                          ₹{amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="rechargeMethod">Payment Method</Label>
                    <Select value={rechargeMethod} onValueChange={setRechargeMethod}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Debit/Credit Card</SelectItem>
                        <SelectItem value="upi">UPI</SelectItem>
                        <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Points and Notes */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="pointsToAdd">Points to Add</Label>
                    <Input
                      id="pointsToAdd"
                      type="number"
                      value={pointsToAdd}
                      onChange={(e) => setPointsToAdd(e.target.value)}
                      placeholder={rechargeAmount ? `Auto: ${calculatePoints(parseFloat(rechargeAmount) || 0)} points` : 'Auto calculated'}
                      min="0"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Leave empty for auto calculation (1 point per ₹10)
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="transactionNote">Transaction Note</Label>
                    <Input
                      id="transactionNote"
                      value={transactionNote}
                      onChange={(e) => setTransactionNote(e.target.value)}
                      placeholder="Optional note"
                    />
                  </div>

                  {/* Summary */}
                  {rechargeAmount && parseFloat(rechargeAmount) > 0 && (
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Recharge Summary</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>Amount:</span>
                          <span className="font-medium">₹{parseFloat(rechargeAmount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Points:</span>
                          <span className="font-medium">{pointsToAdd || calculatePoints(parseFloat(rechargeAmount))} pts</span>
                        </div>
                        <div className="flex justify-between border-t border-blue-300 pt-1">
                          <span>New Balance:</span>
                          <span className="font-medium">₹{(selectedCard.currentBalance + parseFloat(rechargeAmount)).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>New Points:</span>
                          <span className="font-medium">{selectedCard.currentPoints + (parseInt(pointsToAdd) || calculatePoints(parseFloat(rechargeAmount)))} pts</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <Button
                  onClick={handleRecharge}
                  disabled={!rechargeAmount || parseFloat(rechargeAmount) <= 0 || isLoading || selectedCard.status !== 'ACTIVE'}
                  className="min-w-32"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Recharge Card
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
