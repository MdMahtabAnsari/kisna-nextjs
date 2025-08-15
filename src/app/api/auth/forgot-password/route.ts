import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'
import { OTPMethod } from '@/types'

const forgotPasswordSchema = z.object({
  identifier: z.string().min(1, 'Identifier is required'),
  method: z.enum(['SMS', 'EMAIL'])
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { identifier, method } = forgotPasswordSchema.parse(body)

    const supabase = createServerClient()

    // Find user by userId, email, or phone
    const { data: user, error: userError } = await supabase
      .from('User')
      .select('id, email, phone, name')
      .or(`userId.eq.${identifier},email.eq.${identifier},phone.eq.${identifier}`)
      .eq('status', 'APPROVED')
      .single()

    if (userError || !user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString()
    
    // Set expiry (10 minutes from now)
    const expiresAt = new Date()
    expiresAt.setMinutes(expiresAt.getMinutes() + 10)

    // Determine contact info based on method
    let contactInfo = ''
    if (method === 'EMAIL') {
      if (!user.email) {
        return NextResponse.json({ error: 'Email not found for this user' }, { status: 400 })
      }
      contactInfo = user.email
    } else {
      if (!user.phone) {
        return NextResponse.json({ error: 'Phone not found for this user' }, { status: 400 })
      }
      contactInfo = user.phone
    }

    // Save OTP to database
    const { data: otpRecord, error: otpError } = await supabase
      .from('OTP')
      .insert({
        userId: user.id,
        method: method as OTPMethod,
        contactInfo,
        otp: otpCode,
        expiresAt: expiresAt.toISOString(),
        verified: false
      })
      .select()
      .single()

    if (otpError) {
      return NextResponse.json({ error: 'Failed to generate OTP' }, { status: 500 })
    }

    // In production, send actual SMS/Email here
    // For now, we'll just log it (remove in production)
    console.log(`OTP for ${user.name}: ${otpCode} via ${method} to ${contactInfo}`)

    // Simulate sending OTP
    if (method === 'EMAIL') {
      // TODO: Implement actual email sending
      console.log(`Sending email OTP to ${contactInfo}: ${otpCode}`)
    } else {
      // TODO: Implement actual SMS sending
      console.log(`Sending SMS OTP to ${contactInfo}: ${otpCode}`)
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'USER',
      entityId: user.id,
      logType: 'PASSWORD_RESET_REQUEST',
      description: `Password reset OTP requested via ${method}`,
      performedById: user.id
    })

    return NextResponse.json({ 
      otpId: otpRecord.id,
      message: `OTP sent to your ${method.toLowerCase()}`,
      // In development, also return the OTP for testing
      ...(process.env.NODE_ENV === 'development' && { devOtp: otpCode })
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    
    console.error('Forgot password error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
