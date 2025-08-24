'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import Link from 'next/link'
import { DEMO_MODE } from '@/lib/demo-data'
import { Badge } from '@/components/ui/badge'
import { User, Shield, Store } from 'lucide-react'
import {useRouter} from 'next/navigation'

export default function SignInPage() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const result = await signIn('identifier-password', {
      identifier,
      password,
      redirect: false,
    })
    if (result?.error) {
      toast.error(result.error)
    } else {
      toast.success('Signed in successfully!')
      // Redirect or perform any other actions
      router.push('/customer/dashboard')
    }
    setIsLoading(false)
  }


    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-full max-w-4xl flex gap-6">
          {/* Login Form */}
          <Card className="flex-1">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Sign In
              </CardTitle>
              <p className="text-gray-600">
                Enter your credentials to access the Kisna Reward Card System
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="identifier">User ID</Label>
                  <Input
                    id="identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Enter your UserId/Email/Phone Number"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
                <div className="text-center space-y-2">
                  <Link
                    href="/auth/forgot-password"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                  
                </div>
                <div className="text-center">
                  <Link
                    href="/auth/email"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Sign in with Email
                  </Link>
                  <p className="text-sm text-gray-500">
                    Don&apos;t have an account? Contact your administrator.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Demo Credentials */}
          {DEMO_MODE && (
            <Card className="flex-1">
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-bold text-blue-600">
                  Demo Mode - Test Credentials
                </CardTitle>
                <p className="text-gray-600">
                  Use these credentials to test different user roles
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Admin Demo */}
                <div className="p-4 border rounded-lg bg-red-50 border-red-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="h-5 w-5 text-red-600" />
                    <h3 className="font-semibold text-red-900">Admin Account</h3>
                    <Badge variant="destructive">Full Access</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p><strong>User ID:</strong> ADM000001</p>
                    <p><strong>Password:</strong> admin123</p>
                    <p className="text-red-700">• Manage users & shops</p>
                    <p className="text-red-700">• Approve cards</p>
                    <p className="text-red-700">• View all reports</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => {
                      setIdentifier('ADM000001')
                      setPassword('admin123')
                    }}
                  >
                    Auto Fill
                  </Button>
                </div>

                {/* Shop Owner Demo */}
                <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Store className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold text-blue-900">Shop Owner</h3>
                    <Badge className="bg-blue-500 hover:bg-blue-600">Business</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p><strong>User ID:</strong> USR896843</p>
                    <p><strong>Password:</strong> shop123</p>
                    <p className="text-blue-700">• Manage customers</p>
                    <p className="text-blue-700">• Process recharges</p>
                    <p className="text-blue-700">• View transactions</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => {
                      setIdentifier('USR896843')
                      setPassword('shop123')
                    }}
                  >
                    Auto Fill
                  </Button>
                </div>

                {/* Customer Demo */}
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <User className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-green-900">Customer</h3>
                    <Badge className="bg-green-500 hover:bg-green-600">Personal</Badge>
                  </div>
                  <div className="space-y-1 text-sm">
                    <p><strong>User ID:</strong> maraj5823248829</p>
                    <p><strong>Password:</strong> User@123</p>
                    <p className="text-green-700">• View card details</p>
                    <p className="text-green-700">• Self recharge</p>
                    <p className="text-green-700">• Transaction history</p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => {
                      setIdentifier('maraj5823248829')
                      setPassword('User@123')
                    }}
                  >
                    Auto Fill
                  </Button>
                </div>

                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> This is demo mode. All data is simulated for testing purposes.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    )
  }
