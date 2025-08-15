'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Search, QrCode, CreditCard, User, Calendar, Wallet, Camera } from 'lucide-react'

interface CardData {
  cardNumber: string
  userInfo: {
    name: string
    userId: string
    phone: string
    email: string
  }
  cardInfo: {
    status: string
    balance: number
    points: number
    issuedDate: string
    lastTransaction: string
  }
}

export default function QRScanLookupPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isScanning, setIsScanning] = useState(false)
  const [manualCardNumber, setManualCardNumber] = useState('')
  const [cardData, setCardData] = useState<CardData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const lookupCard = async (cardNumber: string) => {
    setIsLoading(true)
    setError('')
    setCardData(null)

    try {
      // Demo card lookup data
      const demoCardData: Record<string, CardData> = {
        'KC240001': {
          cardNumber: 'KC240001',
          userInfo: {
            name: 'Rajesh Kumar',
            userId: 'RK001',
            phone: '+91-9876543210',
            email: 'rajesh@example.com'
          },
          cardInfo: {
            status: 'ACTIVE',
            balance: 2500.00,
            points: 450,
            issuedDate: '2024-01-15',
            lastTransaction: '2024-07-30'
          }
        },
        'KC240002': {
          cardNumber: 'KC240002',
          userInfo: {
            name: 'Priya Sharma',
            userId: 'PS002',
            phone: '+91-9876543211',
            email: 'priya@example.com'
          },
          cardInfo: {
            status: 'ACTIVE',
            balance: 1800.00,
            points: 320,
            issuedDate: '2024-02-20',
            lastTransaction: '2024-07-28'
          }
        },
        'KC240003': {
          cardNumber: 'KC240003',
          userInfo: {
            name: 'Amit Singh',
            userId: 'AS003',
            phone: '+91-9876543212',
            email: 'amit@example.com'
          },
          cardInfo: {
            status: 'BLOCKED',
            balance: 500.00,
            points: 50,
            issuedDate: '2024-03-10',
            lastTransaction: '2024-07-20'
          }
        }
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      if (demoCardData[cardNumber]) {
        setCardData(demoCardData[cardNumber])
        toast.success('Card found successfully')
      } else {
        setError('Card not found. Please check the card number.')
        toast.error('Card not found')
      }
    } catch (error) {
      setError('Failed to lookup card. Please try again.')
      toast.error('Failed to lookup card')
    } finally {
      setIsLoading(false)
    }
  }

  const handleQRScan = (result: any) => {
    if (result) {
      const scannedData = result.text || result
      // Extract card number from QR code (assuming QR contains card number)
      const cardNumber = scannedData.includes('KC') ? scannedData : `KC${scannedData}`
      setManualCardNumber(cardNumber)
      setIsScanning(false)
      lookupCard(cardNumber)
    }
  }

  const handleManualLookup = () => {
    if (!manualCardNumber.trim()) {
      toast.error('Please enter a card number')
      return
    }
    lookupCard(manualCardNumber.trim())
  }

  const getStatusBadge = (status: string) => {
    const statusColors = {
      'ACTIVE': 'bg-green-500',
      'BLOCKED': 'bg-red-500',
      'PENDING': 'bg-yellow-500',
      'EXPIRED': 'bg-gray-500'
    }
    return (
      <span className={`px-2 py-1 rounded-full text-white text-xs ${statusColors[status as keyof typeof statusColors] || 'bg-gray-500'}`}>
        {status}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">QR Card Lookup</h1>
              <p className="text-sm text-gray-600">Scan QR code or search manually</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => router.push('/admin/cards')}>
                Back to Cards
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* QR Scanner Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <QrCode className="h-5 w-5 mr-2" />
                QR Code Scanner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button
                  onClick={() => setIsScanning(!isScanning)}
                  className="w-full"
                  variant={isScanning ? "destructive" : "default"}
                >
                  {isScanning ? 'Stop Scanning' : 'Start QR Scan'}
                </Button>
                
                {isScanning && (
                  <div className="border rounded-lg overflow-hidden bg-gray-100 p-8 text-center">
                    <Camera className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 mb-4">QR Scanner would be active here</p>
                    <p className="text-sm text-gray-500">
                      In a real implementation, this would use device camera to scan QR codes
                    </p>
                    <Button
                      onClick={() => {
                        // Simulate QR scan result for demo
                        const demoCards = ['KC240001', 'KC240002', 'KC240003']
                        const randomCard = demoCards[Math.floor(Math.random() * demoCards.length)]
                        setManualCardNumber(randomCard)
                        setIsScanning(false)
                        lookupCard(randomCard)
                      }}
                      className="mt-4"
                      variant="outline"
                    >
                      Simulate QR Scan (Demo)
                    </Button>
                  </div>
                )}

                {!isScanning && (
                  <div className="text-center py-8 text-gray-500">
                    <QrCode className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                    <p>Click &quot;Start QR Scan&quot; to scan a card&apos;s QR code</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Manual Search Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="h-5 w-5 mr-2" />
                Manual Card Lookup
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Enter Card Number
                  </label>
                  <Input
                    placeholder="KC240001"
                    value={manualCardNumber}
                    onChange={(e) => setManualCardNumber(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleManualLookup()}
                  />
                </div>
                <Button
                  onClick={handleManualLookup}
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? 'Searching...' : 'Lookup Card'}
                </Button>

                <div className="text-center text-sm text-gray-500">
                  <p>Demo Card Numbers to try:</p>
                  <div className="mt-2 space-x-2">
                    <button
                      onClick={() => setManualCardNumber('KC240001')}
                      className="text-blue-600 hover:underline"
                    >
                      KC240001
                    </button>
                    <button
                      onClick={() => setManualCardNumber('KC240002')}
                      className="text-blue-600 hover:underline"
                    >
                      KC240002
                    </button>
                    <button
                      onClick={() => setManualCardNumber('KC240003')}
                      className="text-blue-600 hover:underline"
                    >
                      KC240003
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Error Message */}
        {error && (
          <Card className="mt-6 border-red-200">
            <CardContent className="p-4">
              <div className="text-red-600 text-center">
                <Search className="h-8 w-8 mx-auto mb-2" />
                <p>{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Card Details */}
        {cardData && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Card Details - {cardData.cardNumber}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Customer Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600">Name</label>
                      <p className="font-medium">{cardData.userInfo.name}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">User ID</label>
                      <p className="font-medium">{cardData.userInfo.userId}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Phone</label>
                      <p className="font-medium">{cardData.userInfo.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Email</label>
                      <p className="font-medium">{cardData.userInfo.email}</p>
                    </div>
                  </div>
                </div>

                {/* Card Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Wallet className="h-5 w-5 mr-2" />
                    Card Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600">Status</label>
                      <div className="mt-1">
                        {getStatusBadge(cardData.cardInfo.status)}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Balance</label>
                      <p className="font-medium text-green-600">₹{cardData.cardInfo.balance.toFixed(2)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Points</label>
                      <p className="font-medium text-blue-600">{cardData.cardInfo.points} pts</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Issued Date</label>
                      <p className="font-medium">{new Date(cardData.cardInfo.issuedDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Last Transaction</label>
                      <p className="font-medium">{new Date(cardData.cardInfo.lastTransaction).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-6 pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => router.push(`/admin/cards/${cardData.cardNumber}/transactions`)}
                    variant="outline"
                  >
                    View Transactions
                  </Button>
                  <Button
                    onClick={() => router.push(`/admin/recharge?card=${cardData.cardNumber}`)}
                    variant="outline"
                  >
                    Recharge Card
                  </Button>
                  {cardData.cardInfo.status === 'ACTIVE' && (
                    <Button variant="outline" className="text-orange-600">
                      Block Card
                    </Button>
                  )}
                  {cardData.cardInfo.status === 'BLOCKED' && (
                    <Button variant="outline" className="text-green-600">
                      Unblock Card
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
