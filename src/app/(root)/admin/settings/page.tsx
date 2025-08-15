'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { 
  Settings, 
  Save, 
  Users, 
  CreditCard, 
  DollarSign, 
  Bell, 
  Shield, 
  Database,
  Mail,
  Smartphone,
  Globe,
  Palette,
  User,
  Building,
  Percent
} from 'lucide-react'

interface SettingSection {
  id: string
  title: string
  description: string
  icon: React.ReactNode
}

export default function SettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  // General Settings
  const [companyName, setCompanyName] = useState('Kisna Reward System')
  const [companyEmail, setCompanyEmail] = useState('admin@kisna.com')
  const [companyPhone, setCompanyPhone] = useState('+91-9876543210')
  const [companyAddress, setCompanyAddress] = useState('123 Business District, Mumbai, Maharashtra 400001')
  const [timezone, setTimezone] = useState('Asia/Kolkata')
  const [currency, setCurrency] = useState('INR')

  // Card Settings
  const [defaultCardBalance, setDefaultCardBalance] = useState('1000')
  const [defaultCardPoints, setDefaultCardPoints] = useState('100')
  const [cardPrefix, setCardPrefix] = useState('KC24')
  const [pointsConversionRate, setPointsConversionRate] = useState('10') // 1 point = 10 paisa
  const [maxDailySpend, setMaxDailySpend] = useState('5000')
  const [cardExpiryYears, setCardExpiryYears] = useState('5')

  // Commission Settings
  const [shopCommissionRate, setShopCommissionRate] = useState('2.5')
  const [adminCommissionRate, setAdminCommissionRate] = useState('1.0')
  const [rechargeCommissionRate, setRechargeCommissionRate] = useState('0.5')

  // Notification Settings
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [dailyReports, setDailyReports] = useState(true)
  const [weeklyReports, setWeeklyReports] = useState(true)
  const [lowBalanceAlerts, setLowBalanceAlerts] = useState(true)

  // Security Settings
  const [twoFactorAuth, setTwoFactorAuth] = useState(false)
  const [sessionTimeout, setSessionTimeout] = useState('30')
  const [passwordPolicy, setPasswordPolicy] = useState('strong')
  const [loginAttempts, setLoginAttempts] = useState('5')

  const settingSections: SettingSection[] = [
    {
      id: 'general',
      title: 'General',
      description: 'Basic system configuration and company information',
      icon: <Building className="h-5 w-5" />
    },
    {
      id: 'cards',
      title: 'Card Settings',
      description: 'Configure card parameters and limits',
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      id: 'commission',
      title: 'Commission',
      description: 'Set commission rates and fee structures',
      icon: <Percent className="h-5 w-5" />
    },
    {
      id: 'notifications',
      title: 'Notifications',
      description: 'Configure alerts and reporting preferences',
      icon: <Bell className="h-5 w-5" />
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Security policies and authentication settings',
      icon: <Shield className="h-5 w-5" />
    },
    {
      id: 'integrations',
      title: 'Integrations',
      description: 'Third-party services and API configurations',
      icon: <Globe className="h-5 w-5" />
    }
  ]

  const saveSettings = async (section: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success(`${section} settings saved successfully!`)
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">System Settings</h1>
              <p className="text-sm text-gray-600">Configure system parameters and preferences</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            {settingSections.map((section) => (
              <TabsTrigger key={section.id} value={section.id} className="flex items-center">
                {section.icon}
                <span className="ml-2 hidden sm:inline">{section.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="h-5 w-5 mr-2" />
                  General Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input
                      id="company-name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="company-email">Company Email</Label>
                    <Input
                      id="company-email"
                      type="email"
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="company-phone">Phone Number</Label>
                    <Input
                      id="company-phone"
                      value={companyPhone}
                      onChange={(e) => setCompanyPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                        <SelectItem value="America/New_York">America/New_York (EST)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="currency">Default Currency</Label>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                        <SelectItem value="USD">US Dollar (USD)</SelectItem>
                        <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="company-address">Company Address</Label>
                  <Textarea
                    id="company-address"
                    value={companyAddress}
                    onChange={(e) => setCompanyAddress(e.target.value)}
                    rows={3}
                  />
                </div>
                <Button onClick={() => saveSettings('General')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save General Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Card Settings */}
          <TabsContent value="cards">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Card Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="default-balance">Default Card Balance (₹)</Label>
                    <Input
                      id="default-balance"
                      type="number"
                      value={defaultCardBalance}
                      onChange={(e) => setDefaultCardBalance(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="default-points">Default Points</Label>
                    <Input
                      id="default-points"
                      type="number"
                      value={defaultCardPoints}
                      onChange={(e) => setDefaultCardPoints(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="card-prefix">Card Number Prefix</Label>
                    <Input
                      id="card-prefix"
                      value={cardPrefix}
                      onChange={(e) => setCardPrefix(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="points-rate">Points Conversion Rate (Paisa per Point)</Label>
                    <Input
                      id="points-rate"
                      type="number"
                      value={pointsConversionRate}
                      onChange={(e) => setPointsConversionRate(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="max-daily">Maximum Daily Spend (₹)</Label>
                    <Input
                      id="max-daily"
                      type="number"
                      value={maxDailySpend}
                      onChange={(e) => setMaxDailySpend(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="card-expiry">Card Expiry (Years)</Label>
                    <Input
                      id="card-expiry"
                      type="number"
                      value={cardExpiryYears}
                      onChange={(e) => setCardExpiryYears(e.target.value)}
                    />
                  </div>
                </div>
                <Button onClick={() => saveSettings('Card')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Card Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Commission Settings */}
          <TabsContent value="commission">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Percent className="h-5 w-5 mr-2" />
                  Commission Rates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="shop-commission">Shop Commission (%)</Label>
                    <Input
                      id="shop-commission"
                      type="number"
                      step="0.1"
                      value={shopCommissionRate}
                      onChange={(e) => setShopCommissionRate(e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-1">Commission charged to shops per transaction</p>
                  </div>
                  <div>
                    <Label htmlFor="admin-commission">Admin Commission (%)</Label>
                    <Input
                      id="admin-commission"
                      type="number"
                      step="0.1"
                      value={adminCommissionRate}
                      onChange={(e) => setAdminCommissionRate(e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-1">Platform commission per transaction</p>
                  </div>
                  <div>
                    <Label htmlFor="recharge-commission">Recharge Commission (%)</Label>
                    <Input
                      id="recharge-commission"
                      type="number"
                      step="0.1"
                      value={rechargeCommissionRate}
                      onChange={(e) => setRechargeCommissionRate(e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-1">Commission on card recharges</p>
                  </div>
                </div>
                <Button onClick={() => saveSettings('Commission')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Commission Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notification Settings */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notification Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via email</p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sms-notifications">SMS Notifications</Label>
                      <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      id="sms-notifications"
                      checked={smsNotifications}
                      onCheckedChange={setSmsNotifications}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-notifications">Push Notifications</Label>
                      <p className="text-sm text-gray-500">Browser push notifications</p>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={pushNotifications}
                      onCheckedChange={setPushNotifications}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="daily-reports">Daily Reports</Label>
                      <p className="text-sm text-gray-500">Receive daily activity summaries</p>
                    </div>
                    <Switch
                      id="daily-reports"
                      checked={dailyReports}
                      onCheckedChange={setDailyReports}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="weekly-reports">Weekly Reports</Label>
                      <p className="text-sm text-gray-500">Receive weekly business insights</p>
                    </div>
                    <Switch
                      id="weekly-reports"
                      checked={weeklyReports}
                      onCheckedChange={setWeeklyReports}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="low-balance-alerts">Low Balance Alerts</Label>
                      <p className="text-sm text-gray-500">Alert when card balance is low</p>
                    </div>
                    <Switch
                      id="low-balance-alerts"
                      checked={lowBalanceAlerts}
                      onCheckedChange={setLowBalanceAlerts}
                    />
                  </div>
                </div>
                <Button onClick={() => saveSettings('Notification')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Notification Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Settings */}
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Security Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-500">Enable 2FA for enhanced security</p>
                    </div>
                    <Switch
                      id="two-factor"
                      checked={twoFactorAuth}
                      onCheckedChange={setTwoFactorAuth}
                    />
                  </div>
                  <Separator />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                      <Input
                        id="session-timeout"
                        type="number"
                        value={sessionTimeout}
                        onChange={(e) => setSessionTimeout(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="login-attempts">Max Login Attempts</Label>
                      <Input
                        id="login-attempts"
                        type="number"
                        value={loginAttempts}
                        onChange={(e) => setLoginAttempts(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="password-policy">Password Policy</Label>
                      <Select value={passwordPolicy} onValueChange={setPasswordPolicy}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weak">Weak (6+ characters)</SelectItem>
                          <SelectItem value="medium">Medium (8+ characters, mixed case)</SelectItem>
                          <SelectItem value="strong">Strong (12+ characters, special chars)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <Button onClick={() => saveSettings('Security')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations */}
          <TabsContent value="integrations">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Third-Party Integrations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-6">
                  {/* Payment Gateway */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Payment Gateway</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="gateway-key">API Key</Label>
                        <Input
                          id="gateway-key"
                          type="password"
                          placeholder="Enter payment gateway API key"
                        />
                      </div>
                      <div>
                        <Label htmlFor="gateway-secret">Secret Key</Label>
                        <Input
                          id="gateway-secret"
                          type="password"
                          placeholder="Enter secret key"
                        />
                      </div>
                    </div>
                  </div>

                  {/* SMS Service */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">SMS Service</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="sms-provider">SMS Provider</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select SMS provider" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="twilio">Twilio</SelectItem>
                            <SelectItem value="textlocal">TextLocal</SelectItem>
                            <SelectItem value="msg91">MSG91</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="sms-api-key">SMS API Key</Label>
                        <Input
                          id="sms-api-key"
                          type="password"
                          placeholder="Enter SMS API key"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Email Service */}
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Email Service</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="smtp-host">SMTP Host</Label>
                        <Input
                          id="smtp-host"
                          placeholder="smtp.gmail.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="smtp-port">SMTP Port</Label>
                        <Input
                          id="smtp-port"
                          placeholder="587"
                        />
                      </div>
                      <div>
                        <Label htmlFor="smtp-username">Username</Label>
                        <Input
                          id="smtp-username"
                          placeholder="your-email@domain.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="smtp-password">Password</Label>
                        <Input
                          id="smtp-password"
                          type="password"
                          placeholder="App password"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Button onClick={() => saveSettings('Integration')} disabled={isLoading}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Integration Settings
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
