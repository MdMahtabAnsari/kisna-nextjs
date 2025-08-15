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
import { ShopStatus, User } from '@/types'
import { Store, Upload, Save, ArrowLeft, MapPin, User as UserIcon } from 'lucide-react'

export default function AddShopPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [shopOwners, setShopOwners] = useState<User[]>([])
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    description: '',
    ownerId: '',
    status: ShopStatus.RUNNING,
    gstNumber: '',
    licenseNumber: '',
    category: '',
    openingHours: '',
    closingHours: ''
  })

  const [shopImage, setShopImage] = useState<File | null>(null)

  useEffect(() => {
    loadShopOwners()
  }, [])

  const loadShopOwners = async () => {
    try {
      // Demo shop owners data
      const demoOwners: User[] = [
        {
          id: '1',
          name: 'Rakesh Gupta',
          email: 'rakesh@example.com',
          phone: '+91-9876543210',
          userId: 'RG001',
          aadhaarNumber: '1234-5678-9010',
          role: 'SHOP_OWNER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          name: 'Sunita Sharma',
          email: 'sunita@example.com',
          phone: '+91-9876543211',
          userId: 'SS002',
          aadhaarNumber: '1234-5678-9011',
          role: 'SHOP_OWNER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          name: 'Mahesh Kumar',
          email: 'mahesh@example.com',
          phone: '+91-9876543212',
          userId: 'MK003',
          aadhaarNumber: '1234-5678-9012',
          role: 'SHOP_OWNER' as any,
          status: 'APPROVED' as any,
          password: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ]
      setShopOwners(demoOwners)
    } catch (error) {
      toast.error('Failed to load shop owners')
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (file: File | null) => {
    setShopImage(file)
  }

  const generateShopId = () => {
    const prefix = formData.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase()
    const number = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
    return `SH${prefix}${number}`
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Shop name is required')
      return false
    }
    if (!formData.address.trim()) {
      toast.error('Shop address is required')
      return false
    }
    if (!formData.phone.trim()) {
      toast.error('Phone number is required')
      return false
    }
    if (!formData.ownerId) {
      toast.error('Please select a shop owner')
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

      const shopId = generateShopId()
      
      // In real implementation, this would upload image and create shop
      console.log('Creating shop:', {
        ...formData,
        shopId,
        image: shopImage ? shopImage.name : null
      })

      toast.success('Shop created successfully!')
      router.push('/admin/shops')
    } catch (error) {
      toast.error('Failed to create shop. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      address: '',
      phone: '',
      email: '',
      description: '',
      ownerId: '',
      status: ShopStatus.RUNNING,
      gstNumber: '',
      licenseNumber: '',
      category: '',
      openingHours: '',
      closingHours: ''
    })
    setShopImage(null)
  }

  const categories = [
    'General Store',
    'Grocery',
    'Electronics',
    'Clothing',
    'Pharmacy',
    'Restaurant',
    'Hardware',
    'Mobile & Accessories',
    'Books & Stationery',
    'Sports & Fitness'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Add New Shop</h1>
              <p className="text-sm text-gray-600">Register a new shop in the system</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/shops')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Shops
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Basic Shop Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Store className="h-5 w-5 mr-2" />
                  Shop Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Label htmlFor="name">Shop Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter shop name"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Shop Address *</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Complete shop address"
                      rows={3}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+91-9876543210"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="shop@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="status">Shop Status *</Label>
                    <Select value={formData.status} onValueChange={(value: ShopStatus) => handleInputChange('status', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="RUNNING">Running</SelectItem>
                        <SelectItem value="CLOSED">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Brief description of the shop"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shop Owner Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <UserIcon className="h-5 w-5 mr-2" />
                  Shop Owner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="ownerId">Select Shop Owner *</Label>
                  <Select value={formData.ownerId} onValueChange={(value) => handleInputChange('ownerId', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a shop owner" />
                    </SelectTrigger>
                    <SelectContent>
                      {shopOwners.map(owner => (
                        <SelectItem key={owner.id} value={owner.id}>
                          {owner.name} ({owner.userId}) - {owner.phone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-1">
                    Only approved shop owners are listed here
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Business Details */}
            <Card>
              <CardHeader>
                <CardTitle>Business Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="gstNumber">GST Number</Label>
                    <Input
                      id="gstNumber"
                      value={formData.gstNumber}
                      onChange={(e) => handleInputChange('gstNumber', e.target.value)}
                      placeholder="22AAAAA0000A1Z5"
                    />
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">License Number</Label>
                    <Input
                      id="licenseNumber"
                      value={formData.licenseNumber}
                      onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                      placeholder="Business license number"
                    />
                  </div>
                  <div>
                    <Label htmlFor="openingHours">Opening Hours</Label>
                    <Input
                      id="openingHours"
                      type="time"
                      value={formData.openingHours}
                      onChange={(e) => handleInputChange('openingHours', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="closingHours">Closing Hours</Label>
                    <Input
                      id="closingHours"
                      type="time"
                      value={formData.closingHours}
                      onChange={(e) => handleInputChange('closingHours', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shop Image */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="h-5 w-5 mr-2" />
                  Shop Image
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e.target.files?.[0] || null)}
                    className="hidden"
                    id="shopImage"
                  />
                  <label
                    htmlFor="shopImage"
                    className="cursor-pointer flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                  >
                    <Upload className="h-12 w-12 text-gray-400" />
                    <span className="text-sm text-gray-600 mt-2">
                      {shopImage ? shopImage.name : 'Click to upload shop image'}
                    </span>
                    <span className="text-xs text-gray-500 mt-1">
                      JPG, PNG, GIF up to 10MB
                    </span>
                  </label>
                </div>
              </CardContent>
            </Card>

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
                disabled={isLoading}
                className="min-w-32"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Creating...
                  </div>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Create Shop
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
