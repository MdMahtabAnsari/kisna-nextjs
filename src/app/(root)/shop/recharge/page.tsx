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
  Search,
  Plus,
  Calendar,
  User,
  CircleDollarSign,
  History,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { toast } from 'sonner'

export default function ShopRecharge() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [cards, setCards] = useState<CardType[]>([])
  const [recharges, setRecharges] = useState<Recharge[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCard, setSelectedCard] = useState<CardType | null>(null)
  const [rechargeForm, setRechargeForm] = useState({
    amount: '',
    points: ''
  })
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    // Temporarily bypass authentication for testing
    // if (status === 'loading') return

    // if (!session || (session.user as any)?.role !== 'SHOP_OWNER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadData()
  }, [session, status, router])

  const loadData = async () => {
    setIsLoading(true)
    try {
      // Load cards for this shop
      const cardsResponse = await fetch('/api/cards')
      if (cardsResponse.ok) {
        const cardsData = await cardsResponse.json()
        setCards(cardsData.cards?.filter((card: CardType) => card.status === 'ACTIVE') || [])
      }

      // Load recent recharges
      const rechargeResponse = await fetch('/api/recharge')
      if (rechargeResponse.ok) {
        const rechargeData = await rechargeResponse.json()
        setRecharges(rechargeData.recharges || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
      toast.error('Failed to load data')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCardSearch = (cardNumber: string) => {
    const card = cards.find(c => c.cardNumber === cardNumber)
    if (card) {
      setSelectedCard(card)
      setSearchTerm(cardNumber)
    } else {
      setSelectedCard(null)
      toast.error('Card not found or not active')
    }
  }

  const handleRecharge = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedCard) {
      toast.error('Please select a card first')
      return
    }

    const amount = parseFloat(rechargeForm.amount)
    const points = parseFloat(rechargeForm.points)

    if (amount <= 0 || points <= 0) {
      toast.error('Amount and points must be greater than 0')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch('/api/recharge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardNumber: selectedCard.cardNumber,
          amount,
          points,
          shopId: (session?.user as any).shopId // This would come from session
        })
      })

      if (response.ok) {
        const data = await response.json()
        toast.success(`Recharge successful! New card balance: ${data.newCardPoints} points`)
        setRechargeForm({ amount: '', points: '' })
        setSelectedCard(null)
        setSearchTerm('')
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

  const filteredCards = cards.filter(card =>
    card.cardNumber.includes(searchTerm) ||
    card.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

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

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Card Recharge</h1>
          <p className="text-gray-600">Process card recharges and view history</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recharge Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Process Recharge</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Card Search */}
              <div>
                <Label htmlFor="cardSearch">Search Card</Label>
                <div className="flex space-x-2">
                  <Input
                    id="cardSearch"
                    placeholder="Enter card number"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => handleCardSearch(searchTerm)}
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Selected Card Info */}
              {selectedCard && (
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Card Number</p>
                        <p className="font-medium">{selectedCard.cardNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Card Holder</p>
                        <p className="font-medium">{selectedCard.customer?.name || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Current Points</p>
                        <p className="font-medium text-green-600">{selectedCard.points}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Card Type</p>
                        <Badge variant="secondary">{selectedCard.cardType}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Recharge Form */}
              <form onSubmit={handleRecharge} className="space-y-4">
                <div>
                  <Label htmlFor="amount">Recharge Amount (₹)</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={rechargeForm.amount}
                    onChange={(e) => setRechargeForm(prev => ({ ...prev, amount: e.target.value }))}
                    placeholder="Enter amount"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="points">Points to Add</Label>
                  <Input
                    id="points"
                    type="number"
                    value={rechargeForm.points}
                    onChange={(e) => setRechargeForm(prev => ({ ...prev, points: e.target.value }))}
                    placeholder="Enter points"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={!selectedCard || isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Process Recharge
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Quick Card Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5" />
                <span>Quick Card Lookup</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search cards by number or holder name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                {searchTerm && (
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {filteredCards.slice(0, 5).map((card) => (
                      <div 
                        key={card.id}
                        className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                        onClick={() => setSelectedCard(card)}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{card.cardNumber}</p>
                            <p className="text-sm text-gray-600 flex items-center">
                              <User className="h-3 w-3 mr-1" />
                              {card.customer?.name || 'N/A'}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-green-600 font-medium">
                              {card.points} pts
                            </p>
                            <Badge variant="secondary" className="text-xs">
                              {card.cardType}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Recharges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <History className="h-5 w-5" />
              <span>Recent Recharges</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recharges.length === 0 ? (
              <div className="text-center py-8">
                <CircleDollarSign className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p className="font-medium text-gray-900">No recharges yet</p>
                <p className="text-gray-500">Recent recharges will appear here</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Card Holder</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Points</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recharges.slice(0, 10).map((recharge) => (
                    <TableRow key={recharge.id}>
                      <TableCell className="font-medium">
                        {recharge.card?.cardNumber || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {recharge.card?.customer?.name || 'N/A'}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-green-600">
                          ₹{recharge.amount}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium text-blue-600">
                          {recharge.points} pts
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(recharge.createdAt).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-500 hover:bg-green-600">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Success
                        </Badge>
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
