import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'

const verifyOtpSchema = z.object({
  otpId: z.string().uuid(),
  otp: z.string().length(6)
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { otpId, otp } = verifyOtpSchema.parse(body)

    const supabase = createServerClient()

    // Get OTP record
    const { data: otpRecord, error: otpError } = await supabase
      .from('OTP')
      .select('id, userId, otp, expiresAt, verified')
      .eq('id', otpId)
      .single()

    if (otpError || !otpRecord) {
      return NextResponse.json({ error: 'Invalid OTP request' }, { status: 400 })
    }

    // Check if already verified
    if (otpRecord.verified) {
      return NextResponse.json({ error: 'OTP already used' }, { status: 400 })
    }

    // Check if expired
    const now = new Date()
    const expiresAt = new Date(otpRecord.expiresAt)
    if (now > expiresAt) {
      return NextResponse.json({ error: 'OTP has expired' }, { status: 400 })
    }

    // Verify OTP
    if (otpRecord.otp !== otp) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 })
    }

    // Mark OTP as verified
    const { error: updateError } = await supabase
      .from('OTP')
      .update({ verified: true })
      .eq('id', otpId)

    if (updateError) {
      return NextResponse.json({ error: 'Failed to verify OTP' }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'USER',
      entityId: otpRecord.userId,
      logType: 'OTP_VERIFIED',
      description: 'OTP verified for password reset',
      performedById: otpRecord.userId
    })

    return NextResponse.json({ 
      success: true,
      message: 'OTP verified successfully' 
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    
    console.error('Verify OTP error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
