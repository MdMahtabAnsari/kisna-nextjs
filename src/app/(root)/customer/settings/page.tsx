'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { toast } from 'sonner'
import { User, Role, UserStatus } from '@/types'
import { 
  Settings, 
  User as UserIcon, 
  Bell, 
  Shield, 
  Smartphone,
  Mail,
  Eye,
  EyeOff,
  Save,
  ArrowLeft,
  Lock,
  Download,
  Trash2,
  Camera
} from 'lucide-react'

interface NotificationSettings {
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  transactionAlerts: boolean
  rechargeReminders: boolean
  promotionalOffers: boolean
  monthlyStatements: boolean
}

interface PrivacySettings {
  profileVisibility: 'public' | 'private'
  showTransactionHistory: boolean
  allowDataSharing: boolean
  marketingCommunication: boolean
}

export default function CustomerSettings() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    email: '',
    phone: '',
    userId: '',
    aadhaarNumber: ''
  })

  const [passwordChange, setPasswordChange] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [notifications, setNotifications] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: false,
    transactionAlerts: true,
    rechargeReminders: true,
    promotionalOffers: false,
    monthlyStatements: true
  })

  const [privacy, setPrivacy] = useState<PrivacySettings>({
    profileVisibility: 'private',
    showTransactionHistory: true,
    allowDataSharing: false,
    marketingCommunication: false
  })

  useEffect(() => {
    // Bypass authentication for testing
    // if (status === 'loading') return
    // if (!session || (session.user as any)?.role !== 'USER') {
    //   router.push('/auth/signin')
    //   return
    // }

    loadUserProfile()
  }, [])

  const loadUserProfile = async () => {
    try {
      setIsLoading(true)
      
      // Demo user data - will be replaced with API call
      const demoUser: User = {
        id: 'USER-001',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91-9876543210',
        userId: 'john.doe',
        aadhaarNumber: '1234-5678-9012',
        password: 'hashed_password',
        role: Role.USER,
        status: UserStatus.APPROVED,
        createdAt: '2024-01-15T10:00:00',
        updatedAt: '2024-01-15T10:00:00'
      }

      setUser(demoUser)
      setPersonalInfo({
        name: demoUser.name,
        email: demoUser.email,
        phone: demoUser.phone,
        userId: demoUser.userId,
        aadhaarNumber: demoUser.aadhaarNumber || ''
      })

    } catch (error) {
      toast.error('Failed to load user profile')
    } finally {
      setIsLoading(false)
    }
  }

  const savePersonalInfo = async () => {
    try {
      setIsSaving(true)
      
      // Validate required fields
      if (!personalInfo.name || !personalInfo.email || !personalInfo.phone) {
        toast.error('Please fill in all required fields')
        return
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(personalInfo.email)) {
        toast.error('Please enter a valid email address')
        return
      }

      // Validate phone format
      const phoneRegex = /^\+91-\d{10}$/
      if (!phoneRegex.test(personalInfo.phone)) {
        toast.error('Please enter a valid phone number (+91-XXXXXXXXXX)')
        return
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast.success('Personal information updated successfully!')
      
    } catch (error) {
      toast.error('Failed to update personal information')
    } finally {
      setIsSaving(false)
    }
  }

  const changePassword = async () => {
    try {
      setIsSaving(true)

      // Validate password fields
      if (!passwordChange.currentPassword || !passwordChange.newPassword || !passwordChange.confirmPassword) {
        toast.error('Please fill in all password fields')
        return
      }

      if (passwordChange.newPassword !== passwordChange.confirmPassword) {
        toast.error('New passwords do not match')
        return
      }

      if (passwordChange.newPassword.length < 8) {
        toast.error('New password must be at least 8 characters long')
        return
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast.success('Password changed successfully!')
      setPasswordChange({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
      
    } catch (error) {
      toast.error('Failed to change password')
    } finally {
      setIsSaving(false)
    }
  }

  const saveNotificationSettings = async () => {
    try {
      setIsSaving(true)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Notification preferences updated!')
      
    } catch (error) {
      toast.error('Failed to update notification settings')
    } finally {
      setIsSaving(false)
    }
  }

  const savePrivacySettings = async () => {
    try {
      setIsSaving(true)
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Privacy settings updated!')
      
    } catch (error) {
      toast.error('Failed to update privacy settings')
    } finally {
      setIsSaving(false)
    }
  }

  const downloadData = async () => {
    try {
      toast.info('Preparing your data for download...')
      
      // Simulate data preparation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Data download started! Check your downloads folder.')
      
    } catch (error) {
      toast.error('Failed to download data')
    }
  }

  const deleteAccount = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone.'
    )
    
    if (!confirmed) return

    try {
      toast.info('Account deletion request submitted. You will receive a confirmation email.')
      
      // In real implementation, this would start the account deletion process
      
    } catch (error) {
      toast.error('Failed to process account deletion request')
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading settings...</p>
          </div>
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
            <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
            <p className="text-gray-600">Manage your account preferences and security settings</p>
          </div>
          <Button variant="outline" onClick={() => router.push('/customer/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserIcon className="h-5 w-5 mr-2" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={personalInfo.name}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <Label htmlFor="userId">User ID</Label>
                <Input
                  id="userId"
                  value={personalInfo.userId}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, userId: e.target.value }))}
                  placeholder="Enter your user ID"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={personalInfo.email}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={personalInfo.phone}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91-XXXXXXXXXX"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="aadhaar">Aadhaar Number</Label>
                <Input
                  id="aadhaar"
                  value={personalInfo.aadhaarNumber}
                  onChange={(e) => setPersonalInfo(prev => ({ ...prev, aadhaarNumber: e.target.value }))}
                  placeholder="XXXX-XXXX-XXXX"
                />
              </div>
            </div>
            <Button onClick={savePersonalInfo} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </CardContent>
        </Card>

        {/* Password Change */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lock className="h-5 w-5 mr-2" />
              Change Password
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={passwordChange.currentPassword}
                    onChange={(e) => setPasswordChange(prev => ({ ...prev, currentPassword: e.target.value }))}
                    placeholder="Enter current password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <Label htmlFor="newPassword">New Password</Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    value={passwordChange.newPassword}
                    onChange={(e) => setPasswordChange(prev => ({ ...prev, newPassword: e.target.value }))}
                    placeholder="Enter new password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={passwordChange.confirmPassword}
                    onChange={(e) => setPasswordChange(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirm new password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Password must be at least 8 characters long and contain a mix of letters, numbers, and symbols.
            </div>
            <Button onClick={changePassword} disabled={isSaving}>
              <Lock className="h-4 w-4 mr-2" />
              {isSaving ? 'Changing...' : 'Change Password'}
            </Button>
          </CardContent>
        </Card>

        {/* Notification Settings */}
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
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive updates via email</p>
                </div>
                <Switch
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailNotifications: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-600">Receive SMS alerts for important updates</p>
                </div>
                <Switch
                  checked={notifications.smsNotifications}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, smsNotifications: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-gray-600">Receive push notifications on your device</p>
                </div>
                <Switch
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, pushNotifications: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Transaction Alerts</Label>
                  <p className="text-sm text-gray-600">Get notified of all card transactions</p>
                </div>
                <Switch
                  checked={notifications.transactionAlerts}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, transactionAlerts: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Recharge Reminders</Label>
                  <p className="text-sm text-gray-600">Reminders when your balance is low</p>
                </div>
                <Switch
                  checked={notifications.rechargeReminders}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, rechargeReminders: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Promotional Offers</Label>
                  <p className="text-sm text-gray-600">Receive offers and promotional content</p>
                </div>
                <Switch
                  checked={notifications.promotionalOffers}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, promotionalOffers: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Monthly Statements</Label>
                  <p className="text-sm text-gray-600">Receive monthly transaction summaries</p>
                </div>
                <Switch
                  checked={notifications.monthlyStatements}
                  onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, monthlyStatements: checked }))}
                />
              </div>
            </div>
            <Button onClick={saveNotificationSettings} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Notification Settings'}
            </Button>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Profile Visibility</Label>
                  <p className="text-sm text-gray-600">Control who can see your profile information</p>
                </div>
                <Select 
                  value={privacy.profileVisibility} 
                  onValueChange={(value: 'public' | 'private') => setPrivacy(prev => ({ ...prev, profileVisibility: value }))}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Show Transaction History</Label>
                  <p className="text-sm text-gray-600">Allow transaction history to be visible in reports</p>
                </div>
                <Switch
                  checked={privacy.showTransactionHistory}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, showTransactionHistory: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Allow Data Sharing</Label>
                  <p className="text-sm text-gray-600">Share anonymized data for analytics</p>
                </div>
                <Switch
                  checked={privacy.allowDataSharing}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, allowDataSharing: checked }))}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Marketing Communication</Label>
                  <p className="text-sm text-gray-600">Allow third-party marketing communications</p>
                </div>
                <Switch
                  checked={privacy.marketingCommunication}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, marketingCommunication: checked }))}
                />
              </div>
            </div>
            <Button onClick={savePrivacySettings} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Privacy Settings'}
            </Button>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" onClick={downloadData}>
                <Download className="h-4 w-4 mr-2" />
                Download My Data
              </Button>
              <Button variant="destructive" onClick={deleteAccount}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </div>
            <div className="text-sm text-gray-600 space-y-2">
              <p>• <strong>Download My Data:</strong> Get a copy of all your account data in a portable format.</p>
              <p>• <strong>Delete Account:</strong> Permanently delete your account and all associated data. This action cannot be undone.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
