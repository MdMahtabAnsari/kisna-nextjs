import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const resetPasswordSchema = z.object({
  otpId: z.string().uuid(),
  newPassword: z.string().min(6)
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { otpId, newPassword } = resetPasswordSchema.parse(body)

    const supabase = createServerClient()

    // Get verified OTP record
    const { data: otpRecord, error: otpError } = await supabase
      .from('OTP')
      .select('id, userId, verified')
      .eq('id', otpId)
      .eq('verified', true)
      .single()

    if (otpError || !otpRecord) {
      return NextResponse.json({ error: 'Invalid or unverified OTP' }, { status: 400 })
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 12)

    // Update user password
    const { error: updateError } = await supabase
      .from('User')
      .update({ 
        password: hashedPassword,
        updatedAt: new Date().toISOString()
      })
      .eq('id', otpRecord.userId)

    if (updateError) {
      return NextResponse.json({ error: 'Failed to update password' }, { status: 500 })
    }

    // Mark OTP as used by setting it to expired
    await supabase
      .from('OTP')
      .update({ expiresAt: new Date().toISOString() })
      .eq('id', otpId)

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'USER',
      entityId: otpRecord.userId,
      logType: 'PASSWORD_RESET',
      description: 'Password reset successfully via OTP',
      performedById: otpRecord.userId
    })

    return NextResponse.json({ 
      success: true,
      message: 'Password reset successfully' 
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    
    console.error('Reset password error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
