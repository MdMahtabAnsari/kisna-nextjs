import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/options'
import { createServerClient } from '@/lib/supabase'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { DEMO_MODE, demoUsers } from '@/lib/demo-data'

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  phone: z.string().min(10),
  userId: z.string().min(3),
  aadhaarNumber: z.string().optional(),
  password: z.string().min(6),
  role: z.enum(['USER', 'SHOP_OWNER', 'ADMIN'])
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Demo mode - return demo users
    if (DEMO_MODE) {
      // Return demo users without passwords
      const users = demoUsers.map(user => ({
        ...user,
        password: undefined
      }))

      return NextResponse.json({ users })
    }

    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const role = searchParams.get('role')
    const status = searchParams.get('status')

    let query = supabase
      .from('User')
      .select('id, email, name, phone, userId, role, status, createdAt')
      .order('createdAt', { ascending: false })

    if (role) query = query.eq('role', role)
    if (status) query = query.eq('status', status)

    const { data: users, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ users })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createUserSchema.parse(body)

    const supabase = createServerClient()

    // Check for duplicates
    const { data: existingUser } = await supabase
      .from('User')
      .select('id')
      .or(`email.eq.${validatedData.email},phone.eq.${validatedData.phone},userId.eq.${validatedData.userId}`)
      .single()

    if (existingUser) {
      return NextResponse.json({ error: 'User with this email, phone, or userId already exists' }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 12)

    // Create user
    const { data: user, error } = await supabase
      .from('User')
      .insert({
        ...validatedData,
        password: hashedPassword,
        createdById: (session.user as any).id,
        status: 'PENDING'
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'USER',
      entityId: user.id,
      logType: 'CREATE',
      description: `User ${user.name} created by admin`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ user: { ...user, password: undefined } })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
