'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { Card as CardType, CardStatus, CardType as CardTypeEnum, User, Role, UserStatus } from '@/types'
import { 
  Search, 
  CreditCard, 
  User as UserIcon, 
  Phone, 
  Eye,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'

export default function SearchCards() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<CardType[]>([])

  // Demo data
  const demoCards: CardType[] = [
    {
      id: '1',
      cardNumber: 'KR001234',
      customerId: '1',
      cardType: CardTypeEnum.SILVER,
      status: CardStatus.ACTIVE,
      balance: 1500.00,
      points: 150,
      issueDate: '2024-01-15',
      expiryDate: '2027-01-15',
      isActive: true,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      customer: {
        id: '1',
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 98765 43210',
        userId: 'USR001',
        role: Role.USER,
        status: UserStatus.APPROVED,
        password: '',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      }
    },
    {
      id: '2',
      cardNumber: 'KR001235',
      customerId: '2',
      cardType: CardTypeEnum.GOLD,
      status: CardStatus.ACTIVE,
      balance: 2500.00,
      points: 250,
      issueDate: '2024-02-10',
      expiryDate: '2027-02-10',
      isActive: true,
      createdAt: '2024-02-10',
      updatedAt: '2024-02-10',
      customer: {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya@example.com',
        phone: '+91 87654 32109',
        userId: 'USR002',
        role: Role.USER,
        status: UserStatus.APPROVED,
        password: '',
        createdAt: '2024-02-10',
        updatedAt: '2024-02-10'
      }
    },
    {
      id: '3',
      cardNumber: 'KR001236',
      customerId: '3',
      cardType: CardTypeEnum.SILVER,
      status: CardStatus.BLOCKED,
      balance: 750.00,
      points: 75,
      issueDate: '2024-01-20',
      expiryDate: '2027-01-20',
      isActive: false,
      createdAt: '2024-01-20',
      updatedAt: '2024-01-20',
      customer: {
        id: '3',
        name: 'Amit Patel',
        email: 'amit@example.com',
        phone: '+91 76543 21098',
        userId: 'USR003',
        role: Role.USER,
        status: UserStatus.APPROVED,
        password: '',
        createdAt: '2024-01-20',
        updatedAt: '2024-01-20'
      }
    }
  ]

  const handleSearch = async () => {
    setIsSearching(true)
    try {
      // Simulate API search
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      let results = demoCards

      // Filter by search term
      if (searchTerm) {
        results = results.filter(card => 
          card.cardNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.customer?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          card.customer?.phone.includes(searchTerm) ||
          card.customer?.email.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      // Filter by type
      if (filterType !== 'all') {
        results = results.filter(card => card.cardType === filterType.toUpperCase())
      }

      // Filter by status
      if (filterStatus !== 'all') {
        results = results.filter(card => card.status === filterStatus.toUpperCase())
      }

      setSearchResults(results)
    } catch (error) {
      console.error('Search failed:', error)
    } finally {
      setIsSearching(false)
    }
  }

  const getStatusBadge = (status: CardStatus) => {
    const statusConfig = {
      [CardStatus.ACTIVE]: { label: 'Active', variant: 'default' as const, className: 'bg-green-500 hover:bg-green-600' },
      [CardStatus.BLOCKED]: { label: 'Blocked', variant: 'destructive' as const, className: '' },
      [CardStatus.EXPIRED]: { label: 'Expired', variant: 'secondary' as const, className: '' },
      [CardStatus.PENDING]: { label: 'Pending', variant: 'outline' as const, className: '' }
    }
    
    const config = statusConfig[status]
    return (
      <Badge variant={config.variant} className={config.className}>
        {config.label}
      </Badge>
    )
  }

  const getTypeBadge = (type: CardTypeEnum) => {
    const typeConfig = {
      [CardTypeEnum.SILVER]: { label: 'Silver', className: 'bg-blue-500 hover:bg-blue-600' },
      [CardTypeEnum.GOLD]: { label: 'Gold', className: 'bg-purple-500 hover:bg-purple-600' },
      [CardTypeEnum.PLATINUM]: { label: 'Platinum', className: 'bg-gray-800 hover:bg-gray-900' }
    }
    
    const config = typeConfig[type]
    return (
      <Badge variant="default" className={config.className}>
        {config.label}
      </Badge>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Search Cards</h1>
          <p className="text-gray-600">Find customer cards by number, name, phone, or email</p>
        </div>

        {/* Search Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="h-5 w-5 mr-2" />
              Search & Filter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="search">Search Term</Label>
                <Input
                  id="search"
                  placeholder="Card number, customer name, phone, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div>
                <Label htmlFor="type-filter">Card Type</Label>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="silver">Silver</SelectItem>
                    <SelectItem value="gold">Gold</SelectItem>
                    <SelectItem value="platinum">Platinum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status-filter">Status</Label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="blocked">Blocked</SelectItem>
                    <SelectItem value="expired">Expired</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <Button onClick={handleSearch} disabled={isSearching}>
                {isSearching ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4 mr-2" />
                    Search Cards
                  </>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('')
                  setFilterType('all')
                  setFilterStatus('all')
                  setSearchResults([])
                }}
              >
                Clear Filters
              </Button>
              {searchResults.length > 0 && (
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Results
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Search Results ({searchResults.length} cards found)</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Balance</TableHead>
                    <TableHead>Points</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {searchResults.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell>
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-2 text-blue-500" />
                          <span className="font-medium">{card.cardNumber}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center">
                            <UserIcon className="h-4 w-4 mr-2 text-gray-400" />
                            <span className="font-medium">{card.customer?.name}</span>
                          </div>
                          <div className="flex items-center mt-1">
                            <Phone className="h-3 w-3 mr-2 text-gray-400" />
                            <span className="text-sm text-gray-600">{card.customer?.phone}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getTypeBadge(card.cardType)}</TableCell>
                      <TableCell>{getStatusBadge(card.status)}</TableCell>
                      <TableCell>
                        <span className="font-medium">₹{card.balance.toFixed(2)}</span>
                      </TableCell>
                      <TableCell>
                        <span className="text-blue-600 font-medium">{card.points} pts</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CreditCard className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Total Cards</p>
                  <p className="text-2xl font-bold">1,247</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <div className="h-4 w-4 bg-green-500 rounded-full"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Active Cards</p>
                  <p className="text-2xl font-bold">1,156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <div className="h-4 w-4 bg-red-500 rounded-full"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Blocked Cards</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="h-8 w-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <div className="h-4 w-4 bg-yellow-500 rounded-full"></div>
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Pending Cards</p>
                  <p className="text-2xl font-bold">46</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
