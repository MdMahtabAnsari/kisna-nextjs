'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { User, CardStatus } from '@/types'
import { CreditCard, Upload, Save, ArrowLeft, User as UserIcon, FileImage, QrCode } from 'lucide-react'

export default function IssueNewCardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [customers, setCustomers] = useState<User[]>([])
  const [formData, setFormData] = useState({
    userId: '',
    cardType: 'STANDARD',
    initialBalance: '',
    initialPoints: '',
    notes: ''
  })

  const [documents, setDocuments] = useState({
    userPhoto: null as File | null,
    aadhaarFront: null as File | null,
    aadhaarBack: null as File | null
  })

  useEffect(() => {
    loadCustomers()
  }, [])

  const loadCustomers = async () => {
    try {
      // Demo customers data - only approved users without cards
      const demoCustomers: User[] = [
        {
          id: '1',
          name: 'Vikash Kumar',
          email: 'vikash@example.com',
          phone: '+91-9876543220',
          userId: 'VK001',
          aadhaarNumber: '1234-5678-9020',
          role: 'USER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Anjali Patel',
          email: 'anjali@example.com',
          phone: '+91-9876543221',
          userId: 'AP002',
          aadhaarNumber: '1234-5678-9021',
          role: 'USER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Rohit Sharma',
          email: 'rohit@example.com',
          phone: '+91-9876543222',
          userId: 'RS003',
          aadhaarNumber: '1234-5678-9022',
          role: 'USER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ]
      setCustomers(demoCustomers)
    } catch (error) {
      toast.error('Failed to load customers')
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, file: File | null) => {
    setDocuments(prev => ({ ...prev, [field]: file }))
  }

  const generateCardNumber = () => {
    const timestamp = Date.now().toString().slice(-6)
    return `KC24${timestamp}`
  }

  const validateForm = () => {
    if (!formData.userId) {
      toast.error('Please select a customer')
      return false
    }
    if (formData.initialBalance && parseFloat(formData.initialBalance) < 0) {
      toast.error('Initial balance cannot be negative')
      return false
    }
    if (formData.initialPoints && parseInt(formData.initialPoints) < 0) {
      toast.error('Initial points cannot be negative')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      const cardNumber = generateCardNumber()
      const selectedCustomer = customers.find(c => c.id === formData.userId)
      
      // In real implementation, this would upload documents and create card
      console.log('Issuing new card:', {
        cardNumber,
        customer: selectedCustomer,
        ...formData,
        documents: Object.keys(documents).filter(key => documents[key as keyof typeof documents])
      })

      toast.success(`Card ${cardNumber} issued successfully to ${selectedCustomer?.name}!`)
      router.push('/admin/cards')
    } catch (error) {
      toast.error('Failed to issue card. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      userId: '',
      cardType: 'STANDARD',
      initialBalance: '',
      initialPoints: '',
      notes: ''
    })
    setDocuments({
      userPhoto: null,
      aadhaarFront: null,
      aadhaarBack: null
    })
  }

  const selectedCustomer = customers.find(c => c.id === formData.userId)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Issue New Card</h1>
              <p className="text-sm text-gray-600">Create a new Kisna reward card for a customer</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/cards')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Cards
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Customer Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserIcon className="h-5 w-5 mr-2" />
                  Select Customer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="userId">Customer *</Label>
                    <Select value={formData.userId} onValueChange={(value) => handleInputChange('userId', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a customer" />
                      </SelectTrigger>
                      <SelectContent>
                        {customers.map(customer => (
                          <SelectItem key={customer.id} value={customer.id}>
                            {customer.name} ({customer.userId}) - {customer.phone}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-500 mt-1">
                      Only approved customers without cards are listed
                    </p>
                  </div>

                  {/* Selected Customer Details */}
                  {selectedCustomer && (
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Selected Customer Details</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-blue-700">Name:</span>
                          <span className="ml-2 font-medium">{selectedCustomer.name}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">User ID:</span>
                          <span className="ml-2 font-medium">{selectedCustomer.userId}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Phone:</span>
                          <span className="ml-2 font-medium">{selectedCustomer.phone}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Email:</span>
                          <span className="ml-2 font-medium">{selectedCustomer.email}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Aadhaar:</span>
                          <span className="ml-2 font-medium">{selectedCustomer.aadhaarNumber}</span>
                        </div>
                        <div>
                          <span className="text-blue-700">Status:</span>
                          <span className="ml-2 font-medium text-green-600">{selectedCustomer.status}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Card Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Card Configuration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="cardType">Card Type *</Label>
                    <Select value={formData.cardType} onValueChange={(value) => handleInputChange('cardType', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="STANDARD">Standard Card</SelectItem>
                        <SelectItem value="PREMIUM">Premium Card</SelectItem>
                        <SelectItem value="VIP">VIP Card</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Card Number</Label>
                    <Input
                      value="Auto-generated on creation"
                      disabled
                      className="bg-gray-100"
                    />
                  </div>
                  <div>
                    <Label htmlFor="initialBalance">Initial Balance (₹)</Label>
                    <Input
                      id="initialBalance"
                      type="number"
                      value={formData.initialBalance}
                      onChange={(e) => handleInputChange('initialBalance', e.target.value)}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <Label htmlFor="initialPoints">Initial Points</Label>
                    <Input
                      id="initialPoints"
                      type="number"
                      value={formData.initialPoints}
                      onChange={(e) => handleInputChange('initialPoints', e.target.value)}
                      placeholder="0"
                      min="0"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                      placeholder="Optional notes about the card issuance"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Verification */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileImage className="h-5 w-5 mr-2" />
                  Document Verification
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label>Customer Photo</Label>
                    <div className="mt-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload('userPhoto', e.target.files?.[0] || null)}
                        className="hidden"
                        id="userPhoto"
                      />
                      <label
                        htmlFor="userPhoto"
                        className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                      >
                        <Upload className="h-8 w-8 text-gray-400" />
                        <span className="text-sm text-gray-600 mt-2">
                          {documents.userPhoto ? documents.userPhoto.name : 'Upload Photo'}
                        </span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <Label>Aadhaar Front</Label>
                    <div className="mt-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload('aadhaarFront', e.target.files?.[0] || null)}
                        className="hidden"
                        id="aadhaarFront"
                      />
                      <label
                        htmlFor="aadhaarFront"
                        className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                      >
                        <Upload className="h-8 w-8 text-gray-400" />
                        <span className="text-sm text-gray-600 mt-2">
                          {documents.aadhaarFront ? documents.aadhaarFront.name : 'Upload Front'}
                        </span>
                      </label>
                    </div>
                  </div>
                  <div>
                    <Label>Aadhaar Back</Label>
                    <div className="mt-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload('aadhaarBack', e.target.files?.[0] || null)}
                        className="hidden"
                        id="aadhaarBack"
                      />
                      <label
                        htmlFor="aadhaarBack"
                        className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                      >
                        <Upload className="h-8 w-8 text-gray-400" />
                        <span className="text-sm text-gray-600 mt-2">
                          {documents.aadhaarBack ? documents.aadhaarBack.name : 'Upload Back'}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Documents are required for card verification and will be reviewed before activation.
                </p>
              </CardContent>
            </Card>

            {/* Card Preview */}
            {selectedCustomer && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <QrCode className="h-5 w-5 mr-2" />
                    Card Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white max-w-md">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold">KISNA REWARD CARD</h3>
                        <p className="text-sm opacity-90">{formData.cardType}</p>
                      </div>
                      <div className="w-8 h-8 bg-white/20 rounded"></div>
                    </div>
                    <div className="mb-4">
                      <p className="text-2xl font-mono tracking-wider">**** **** ****</p>
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-xs opacity-75">CARDHOLDER</p>
                        <p className="font-medium">{selectedCustomer.name.toUpperCase()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs opacity-75">VALID THRU</p>
                        <p className="font-medium">12/29</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <Button
                type="button"
                variant="outline"
                onClick={resetForm}
                disabled={isLoading}
              >
                Reset Form
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !formData.userId}
                className="min-w-32"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Issuing...
                  </div>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Issue Card
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </main>
    </div>
  )
}
