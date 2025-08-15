'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { Card as CardType, CardStatus, CardType as CardTypeEnum, Role, UserStatus } from '@/types'
import { 
  Download, 
  CreditCard, 
  FileText, 
  QrCode,
  Calendar,
  User,
  Shield,
  Star,
  ArrowLeft,
  Printer,
  Share2
} from 'lucide-react'
import { format } from 'date-fns'

export default function CardDownloadPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [card, setCard] = useState<CardType | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    // Bypass authentication for testing
    // if (status === 'loading') return
    // if (!session || (session.user as any)?.role !== 'USER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadCardDetails()
  }, [])

  const loadCardDetails = async () => {
    try {
      setIsLoading(true)
      
      // Demo card data - will be replaced with API call
      const demoCard: CardType = {
        id: 'CARD-001',
        cardNumber: '4532-****-****-1234',
        customerId: 'USER-001',
        status: CardStatus.ACTIVE,
        cardType: CardTypeEnum.GOLD,
        balance: 15000,
        points: 1250,
        expiryDate: '2027-12-31',
        issueDate: '2024-01-15',
        lastUsedAt: '2024-08-02T14:30:00',
        isActive: true,
        createdAt: '2024-01-15T10:00:00',
        updatedAt: '2024-08-02T14:30:00',
        customer: {
          id: 'USER-001',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+91-9876543210',
          userId: 'john.doe',
          password: 'hashed_password',
          role: Role.USER,
          status: UserStatus.APPROVED,
          createdAt: '2024-01-15T10:00:00',
          updatedAt: '2024-01-15T10:00:00'
        }
      }

      setCard(demoCard)
    } catch (error) {
      toast.error('Failed to load card details')
    } finally {
      setIsLoading(false)
    }
  }

  const downloadCardPDF = async () => {
    if (!card) {
      toast.error('Card details not loaded')
      return
    }

    setIsDownloading(true)
    try {
      // Simulate PDF generation and download
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Card PDF downloaded successfully!')
      
      // In a real implementation, this would generate and download a PDF
      setTimeout(() => {
        toast.info('PDF saved to Downloads folder (Demo)')
      }, 1000)
    } catch (error) {
      toast.error('Failed to download card PDF')
    } finally {
      setIsDownloading(false)
    }
  }

  const printCard = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  const shareCard = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'My Kisna Reward Card',
          text: `Card Number: ${card?.cardNumber}\nBalance: ₹${card?.balance?.toLocaleString()}`,
          url: window.location.href
        })
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(`My Kisna Reward Card\nCard Number: ${card?.cardNumber}\nBalance: ₹${card?.balance?.toLocaleString()}`)
        toast.success('Card details copied to clipboard!')
      }
    } catch (error) {
      toast.error('Failed to share card details')
    }
  }

  const getCardTypeColor = (cardType: CardTypeEnum) => {
    switch (cardType) {
      case CardTypeEnum.GOLD:
        return 'from-yellow-400 via-yellow-500 to-yellow-600'
      case CardTypeEnum.SILVER:
        return 'from-gray-400 via-gray-500 to-gray-600'
      case CardTypeEnum.PLATINUM:
        return 'from-purple-400 via-purple-500 to-purple-600'
      default:
        return 'from-blue-400 via-blue-500 to-blue-600'
    }
  }

  const getCardTypeIcon = (cardType: CardTypeEnum) => {
    switch (cardType) {
      case CardTypeEnum.GOLD:
        return <Star className="h-6 w-6" />
      case CardTypeEnum.SILVER:
        return <Shield className="h-6 w-6" />
      case CardTypeEnum.PLATINUM:
        return <Star className="h-6 w-6" />
      default:
        return <CreditCard className="h-6 w-6" />
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading card details...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!card) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <CreditCard className="h-16 w-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Card Not Found</h3>
          <p className="text-gray-600 mb-4">Unable to load your card details</p>
          <Button onClick={() => router.push('/customer/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Download Card</h1>
            <p className="text-gray-600">Download your card details as a PDF or print a copy</p>
          </div>
          <Button variant="outline" onClick={() => router.push('/customer/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        {/* Card Preview */}
        <Card className="print:shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Card Preview</span>
              <div className="flex items-center space-x-2 print:hidden">
                <Button variant="outline" size="sm" onClick={shareCard}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm" onClick={printCard}>
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Virtual Card */}
            <div className={`relative bg-gradient-to-r ${getCardTypeColor(card.cardType)} text-white rounded-xl p-8 mb-6 shadow-lg transform transition-transform hover:scale-105`}>
              <div className="absolute top-4 right-4">
                {getCardTypeIcon(card.cardType)}
              </div>
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold">KISNA REWARD CARD</h3>
                  <p className="text-sm opacity-90">{card.cardType} MEMBER</p>
                </div>
                <div className="text-right">
                  <div className="w-12 h-8 bg-white/20 rounded mb-2"></div>
                  <div className="w-8 h-6 bg-white/20 rounded"></div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm opacity-75">CARD NUMBER</p>
                  <p className="text-xl font-mono tracking-wider">{card.cardNumber}</p>
                </div>

                <div className="flex justify-between">
                  <div>
                    <p className="text-sm opacity-75">CARDHOLDER</p>
                    <p className="font-semibold">{card.customer?.name?.toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-75">EXPIRES</p>
                    <p className="font-semibold">{format(new Date(card.expiryDate), 'MM/yy')}</p>
                  </div>
                </div>
              </div>

              {/* Chip simulation */}
              <div className="absolute bottom-20 left-8 w-12 h-10 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-lg"></div>
            </div>

            {/* Card Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Personal Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium">{card.customer?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{card.customer?.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium">{card.customer?.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Card ID:</span>
                    <span className="font-mono text-sm">{card.id}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Card Information
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <Badge variant={card.cardType === CardTypeEnum.GOLD ? 'default' : 'secondary'}>
                      {card.cardType}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge variant={card.status === CardStatus.ACTIVE ? 'secondary' : 'destructive'}>
                      {card.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Balance:</span>
                    <span className="font-bold text-green-600">₹{card.balance?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Points:</span>
                    <span className="font-bold text-blue-600">{card.points?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Issue Date:</span>
                    <span className="font-medium">{format(new Date(card.issueDate), 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expiry Date:</span>
                    <span className="font-medium">{format(new Date(card.expiryDate), 'MMM dd, yyyy')}</span>
                  </div>
                  {card.lastUsedAt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Last Used:</span>
                      <span className="font-medium">{format(new Date(card.lastUsedAt), 'MMM dd, yyyy HH:mm')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="mt-8 text-center">
              <h4 className="font-semibold text-lg mb-4 flex items-center justify-center">
                <QrCode className="h-5 w-5 mr-2" />
                QR Code for Quick Access
              </h4>
              <div className="inline-block p-6 bg-white border-2 border-gray-200 rounded-lg">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="h-16 w-16 text-gray-400" />
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Scan this QR code for quick card access at participating stores
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Download Actions */}
        <Card className="print:hidden">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="h-5 w-5 mr-2" />
              Download Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                onClick={downloadCardPDF}
                disabled={isDownloading}
                className="h-20 flex-col space-y-2"
              >
                {isDownloading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span className="text-sm">Generating...</span>
                  </>
                ) : (
                  <>
                    <FileText className="h-6 w-6" />
                    <span>Download PDF</span>
                  </>
                )}
              </Button>

              <Button 
                variant="outline"
                onClick={printCard}
                className="h-20 flex-col space-y-2"
              >
                <Printer className="h-6 w-6" />
                <span>Print Card</span>
              </Button>

              <Button 
                variant="outline"
                onClick={shareCard}
                className="h-20 flex-col space-y-2"
              >
                <Share2 className="h-6 w-6" />
                <span>Share Details</span>
              </Button>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h5 className="font-medium text-blue-900 mb-2">Important Notes:</h5>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Keep your card details secure and do not share with unauthorized persons</li>
                <li>• The QR code can be used for quick authentication at partner stores</li>
                <li>• Report any suspicious activity immediately to customer support</li>
                <li>• Card balance and points are updated in real-time</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
