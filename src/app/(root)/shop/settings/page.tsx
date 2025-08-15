'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { 
  Settings as SettingsIcon, 
  Store,
  User,
  Bell,
  Shield,
  CreditCard,
  Printer,
  Wifi,
  Save,
  RefreshCw
} from 'lucide-react'

interface ShopSettings {
  // Shop Information
  shopName: string
  shopAddress: string
  shopPhone: string
  shopEmail: string
  shopDescription: string
  
  // Business Settings
  businessHours: {
    openTime: string
    closeTime: string
    workingDays: string[]
  }
  
  // Payment Settings
  acceptPoints: boolean
  maxPointsPercentage: number
  pointsExchangeRate: number
  
  // Notification Settings
  emailNotifications: boolean
  smsNotifications: boolean
  lowBalanceAlert: boolean
  dailyReports: boolean
  
  // Receipt Settings
  receiptHeader: string
  receiptFooter: string
  printReceipts: boolean
  emailReceipts: boolean
  
  // Security Settings
  requirePin: boolean
  sessionTimeout: number
  twoFactorAuth: boolean
}

export default function ShopSettings() {
  const [isLoading, setIsLoading] = useState(false)
  const [settings, setSettings] = useState<ShopSettings>({
    // Shop Information
    shopName: 'Kisna Electronics Store',
    shopAddress: '123 Main Street, Mumbai, Maharashtra 400001',
    shopPhone: '+91 22 1234 5678',
    shopEmail: 'shop@kisnastore.com',
    shopDescription: 'Electronics and appliances store with reward card facility',
    
    // Business Settings
    businessHours: {
      openTime: '09:00',
      closeTime: '21:00',
      workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
    },
    
    // Payment Settings
    acceptPoints: true,
    maxPointsPercentage: 50,
    pointsExchangeRate: 10, // 10 rupees = 1 point
    
    // Notification Settings
    emailNotifications: true,
    smsNotifications: false,
    lowBalanceAlert: true,
    dailyReports: true,
    
    // Receipt Settings
    receiptHeader: 'Kisna Electronics Store',
    receiptFooter: 'Thank you for shopping with us!',
    printReceipts: true,
    emailReceipts: false,
    
    // Security Settings
    requirePin: true,
    sessionTimeout: 30, // minutes
    twoFactorAuth: false
  })

  const handleSaveSettings = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleBusinessHoursChange = (field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        [field]: value
      }
    }))
  }

  const toggleWorkingDay = (day: string) => {
    setSettings(prev => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        workingDays: prev.businessHours.workingDays.includes(day)
          ? prev.businessHours.workingDays.filter(d => d !== day)
          : [...prev.businessHours.workingDays, day]
      }
    }))
  }

  const workingDaysOptions = [
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
    { value: 'sunday', label: 'Sunday' }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shop Settings</h1>
            <p className="text-gray-600">Manage your shop configuration and preferences</p>
          </div>
          <Button onClick={handleSaveSettings} disabled={isLoading}>
            {isLoading ? (
              <>
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Shop Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="h-5 w-5 mr-2" />
                Shop Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="shop-name">Shop Name</Label>
                <Input
                  id="shop-name"
                  value={settings.shopName}
                  onChange={(e) => handleInputChange('shopName', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="shop-address">Address</Label>
                <Textarea
                  id="shop-address"
                  value={settings.shopAddress}
                  onChange={(e) => handleInputChange('shopAddress', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shop-phone">Phone</Label>
                  <Input
                    id="shop-phone"
                    value={settings.shopPhone}
                    onChange={(e) => handleInputChange('shopPhone', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="shop-email">Email</Label>
                  <Input
                    id="shop-email"
                    type="email"
                    value={settings.shopEmail}
                    onChange={(e) => handleInputChange('shopEmail', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="shop-description">Description</Label>
                <Textarea
                  id="shop-description"
                  value={settings.shopDescription}
                  onChange={(e) => handleInputChange('shopDescription', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <SettingsIcon className="h-5 w-5 mr-2" />
                Business Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="open-time">Opening Time</Label>
                  <Input
                    id="open-time"
                    type="time"
                    value={settings.businessHours.openTime}
                    onChange={(e) => handleBusinessHoursChange('openTime', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="close-time">Closing Time</Label>
                  <Input
                    id="close-time"
                    type="time"
                    value={settings.businessHours.closeTime}
                    onChange={(e) => handleBusinessHoursChange('closeTime', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <Label>Working Days</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {workingDaysOptions.map((day) => (
                    <div key={day.value} className="flex items-center space-x-2">
                      <Switch
                        checked={settings.businessHours.workingDays.includes(day.value)}
                        onCheckedChange={() => toggleWorkingDay(day.value)}
                      />
                      <span className="text-sm">{day.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Accept Points Payment</Label>
                  <p className="text-sm text-gray-600">Allow customers to pay with reward points</p>
                </div>
                <Switch
                  checked={settings.acceptPoints}
                  onCheckedChange={(checked) => handleInputChange('acceptPoints', checked)}
                />
              </div>
              <div>
                <Label htmlFor="max-points">Maximum Points Usage (%)</Label>
                <Input
                  id="max-points"
                  type="number"
                  min="0"
                  max="100"
                  value={settings.maxPointsPercentage}
                  onChange={(e) => handleInputChange('maxPointsPercentage', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-600 mt-1">Maximum percentage of bill that can be paid with points</p>
              </div>
              <div>
                <Label htmlFor="exchange-rate">Points Exchange Rate</Label>
                <Input
                  id="exchange-rate"
                  type="number"
                  min="1"
                  value={settings.pointsExchangeRate}
                  onChange={(e) => handleInputChange('pointsExchangeRate', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-600 mt-1">How many rupees equal 1 point</p>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive notifications via email</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => handleInputChange('emailNotifications', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-600">Receive notifications via SMS</p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) => handleInputChange('smsNotifications', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Low Balance Alerts</Label>
                  <p className="text-sm text-gray-600">Alert when customer card balance is low</p>
                </div>
                <Switch
                  checked={settings.lowBalanceAlert}
                  onCheckedChange={(checked) => handleInputChange('lowBalanceAlert', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Daily Reports</Label>
                  <p className="text-sm text-gray-600">Receive daily transaction reports</p>
                </div>
                <Switch
                  checked={settings.dailyReports}
                  onCheckedChange={(checked) => handleInputChange('dailyReports', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Receipt Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Printer className="h-5 w-5 mr-2" />
                Receipt Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="receipt-header">Receipt Header</Label>
                <Input
                  id="receipt-header"
                  value={settings.receiptHeader}
                  onChange={(e) => handleInputChange('receiptHeader', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="receipt-footer">Receipt Footer</Label>
                <Input
                  id="receipt-footer"
                  value={settings.receiptFooter}
                  onChange={(e) => handleInputChange('receiptFooter', e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Print Receipts</Label>
                  <p className="text-sm text-gray-600">Automatically print receipts</p>
                </div>
                <Switch
                  checked={settings.printReceipts}
                  onCheckedChange={(checked) => handleInputChange('printReceipts', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Email Receipts</Label>
                  <p className="text-sm text-gray-600">Send receipts to customer email</p>
                </div>
                <Switch
                  checked={settings.emailReceipts}
                  onCheckedChange={(checked) => handleInputChange('emailReceipts', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Require PIN for Transactions</Label>
                  <p className="text-sm text-gray-600">Require PIN verification for transactions</p>
                </div>
                <Switch
                  checked={settings.requirePin}
                  onCheckedChange={(checked) => handleInputChange('requirePin', checked)}
                />
              </div>
              <div>
                <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                <Input
                  id="session-timeout"
                  type="number"
                  min="5"
                  max="120"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleInputChange('sessionTimeout', parseInt(e.target.value))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-gray-600">Enable 2FA for enhanced security</p>
                </div>
                <Switch
                  checked={settings.twoFactorAuth}
                  onCheckedChange={(checked) => handleInputChange('twoFactorAuth', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Save Button */}
        <div className="flex justify-center pt-6">
          <Button onClick={handleSaveSettings} disabled={isLoading} size="lg">
            {isLoading ? (
              <>
                <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                Saving Settings...
              </>
            ) : (
              <>
                <Save className="h-5 w-5 mr-2" />
                Save All Settings
              </>
            )}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
