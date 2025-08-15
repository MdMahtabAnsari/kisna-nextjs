'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { 
  ShoppingCart, 
  CreditCard, 
  Search,
  Plus,
  Minus,
  Calculator,
  Save,
  ArrowLeft,
  User,
  DollarSign
} from 'lucide-react'
import { useRouter } from 'next/navigation'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
}

interface CustomerCard {
  cardNumber: string
  customerName: string
  balance: number
  points: number
}

export default function NewTransaction() {
  const router = useRouter()
  const [cardNumber, setCardNumber] = useState('')
  const [customer, setCustomer] = useState<CustomerCard | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [newItem, setNewItem] = useState({ name: '', price: '' })
  const [pointsToUse, setPointsToUse] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Demo customer data
  const demoCustomers: CustomerCard[] = [
    {
      cardNumber: 'KR001234',
      customerName: 'Rajesh Kumar',
      balance: 1500.00,
      points: 150
    },
    {
      cardNumber: 'KR001235',
      customerName: 'Priya Sharma',
      balance: 2500.00,
      points: 250
    },
    {
      cardNumber: 'KR001236',
      customerName: 'Amit Patel',
      balance: 750.00,
      points: 75
    }
  ]

  const searchCard = async () => {
    if (!cardNumber.trim()) {
      toast.error('Please enter a card number')
      return
    }

    setIsSearching(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const foundCustomer = demoCustomers.find(c => 
        c.cardNumber.toLowerCase() === cardNumber.toLowerCase()
      )
      
      if (foundCustomer) {
        setCustomer(foundCustomer)
        toast.success('Card found successfully!')
      } else {
        toast.error('Card not found. Please check the card number.')
        setCustomer(null)
      }
    } catch (error) {
      toast.error('Failed to search card')
    } finally {
      setIsSearching(false)
    }
  }

  const addItemToCart = () => {
    if (!newItem.name.trim() || !newItem.price) {
      toast.error('Please enter item name and price')
      return
    }

    const item: CartItem = {
      id: Date.now().toString(),
      name: newItem.name,
      price: parseFloat(newItem.price),
      quantity: 1
    }

    setCart(prev => [...prev, item])
    setNewItem({ name: '', price: '' })
    toast.success('Item added to cart')
  }

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(item => item.id !== itemId))
  }

  const updateQuantity = (itemId: string, change: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQuantity = Math.max(1, item.quantity + change)
        return { ...item, quantity: newQuantity }
      }
      return item
    }))
  }

  const getTotalAmount = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getPointsDiscount = () => {
    return pointsToUse * 1 // 1 point = ₹1
  }

  const getFinalAmount = () => {
    return Math.max(0, getTotalAmount() - getPointsDiscount())
  }

  const processTransaction = async () => {
    if (!customer) {
      toast.error('Please search and select a customer card')
      return
    }

    if (cart.length === 0) {
      toast.error('Please add items to cart')
      return
    }

    const finalAmount = getFinalAmount()
    if (finalAmount > customer.balance) {
      toast.error('Insufficient balance on card')
      return
    }

    setIsProcessing(true)
    try {
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Transaction completed successfully!')
      
      // Reset form
      setCardNumber('')
      setCustomer(null)
      setCart([])
      setPointsToUse(0)
      
      // Redirect back to transactions page
      setTimeout(() => {
        router.push('/shop/transactions')
      }, 1500)
    } catch (error) {
      toast.error('Transaction failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <DashboardLayout>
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
          {/* Customer & Cart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Card Search */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Customer Card
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Enter card number (e.g., KR001234)"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && searchCard()}
                    />
                    <Button onClick={searchCard} disabled={isSearching}>
                      {isSearching ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  
                  {customer && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <User className="h-8 w-8 text-green-600 mr-3" />
                          <div>
                            <p className="font-medium text-green-900">{customer.customerName}</p>
                            <p className="text-sm text-green-700">{customer.cardNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-green-700">Balance: ₹{customer.balance.toFixed(2)}</p>
                          <p className="text-sm text-green-700">Points: {customer.points}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Add Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="item-name">Item Name</Label>
                    <Input
                      id="item-name"
                      placeholder="Enter item name"
                      value={newItem.name}
                      onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="item-price">Price (₹)</Label>
                    <div className="flex space-x-2">
                      <Input
                        id="item-price"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={newItem.price}
                        onChange={(e) => setNewItem(prev => ({ ...prev, price: e.target.value }))}
                      />
                      <Button onClick={addItemToCart}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cart Items */}
            {cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Cart Items ({cart.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">₹{item.price.toFixed(2)} each</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <span className="w-20 text-right font-medium">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Minus className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Transaction Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calculator className="h-5 w-5 mr-2" />
                  Transaction Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{getTotalAmount().toFixed(2)}</span>
                  </div>
                  
                  {customer && customer.points > 0 && (
                    <div>
                      <Label htmlFor="points">Use Points (Available: {customer.points})</Label>
                      <Input
                        id="points"
                        type="number"
                        min="0"
                        max={Math.min(customer.points, getTotalAmount())}
                        value={pointsToUse}
                        onChange={(e) => setPointsToUse(parseInt(e.target.value) || 0)}
                      />
                      <p className="text-xs text-gray-600 mt-1">
                        1 point = ₹1 discount
                      </p>
                    </div>
                  )}
                  
                  {pointsToUse > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Points Discount:</span>
                      <span>-₹{getPointsDiscount().toFixed(2)}</span>
                    </div>
                  )}
                  
                  <hr />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{getFinalAmount().toFixed(2)}</span>
                  </div>
                </div>

                {customer && (
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-700">
                      Remaining Balance: ₹{(customer.balance - getFinalAmount()).toFixed(2)}
                    </p>
                    <p className="text-sm text-blue-700">
                      Points After: {customer.points - pointsToUse + Math.floor(getFinalAmount() / 10)}
                    </p>
                  </div>
                )}

                <Button 
                  onClick={processTransaction}
                  disabled={isProcessing || !customer || cart.length === 0}
                  className="w-full"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Complete Transaction
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Quick Add Items */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Quick Add</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'Coffee', price: 50 },
                    { name: 'Snacks', price: 30 },
                    { name: 'Water Bottle', price: 20 },
                    { name: 'Newspaper', price: 5 }
                  ].map((item, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const cartItem: CartItem = {
                          id: Date.now().toString() + index,
                          name: item.name,
                          price: item.price,
                          quantity: 1
                        }
                        setCart(prev => [...prev, cartItem])
                      }}
                    >
                      {item.name} - ₹{item.price}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
