import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/options'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'
import { v4 as uuidv4 } from 'uuid'
import { DEMO_MODE, demoCards } from '@/lib/demo-data'

const createCardSchema = z.object({
  cardHolder: z.string().min(2),
  userId: z.string().uuid(),
  aadhaarNumber: z.string().min(12),
  phone: z.string().min(10),
  email: z.string().email().optional()
})

const approveCardSchema = z.object({
  cardId: z.string().uuid(),
  approve: z.boolean()
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Demo mode - return demo cards
    if (DEMO_MODE) {
      const userRole = (session.user as any).role
      const userId = (session.user as any).id

      let cards = demoCards

      // Filter based on role
      if (userRole === 'USER') {
        cards = cards.filter(card => card.customerId === userId)
      }

      return NextResponse.json({ cards })
    }

    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const userId = searchParams.get('userId')

    let query = supabase
      .from('Card')
      .select(`
        *,
        user:User(name, phone, email),
        createdBy:User!createdById(name),
        approvedBy:User!approvedById(name)
      `)
      .order('createdAt', { ascending: false })

    // Role-based filtering
    const userRole = (session.user as any).role
    if (userRole === 'USER') {
      query = query.eq('userId', (session.user as any).id)
    } else if (userRole === 'SHOP_OWNER') {
      // Shop owners can see cards for users under their shop
      // This would need additional logic based on shop relationships
    }

    if (status) query = query.eq('status', status)
    if (userId && userRole === 'ADMIN') query = query.eq('userId', userId)

    const { data: cards, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ cards })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createCardSchema.parse(body)

    const supabase = createServerClient()

    // Generate unique card number
    const cardNumber = `KC${Date.now()}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
    
    // Generate CVV
    const cvv = Math.floor(Math.random() * 900 + 100).toString()
    
    // Set expiry date (5 years from now)
    const expiryDate = new Date()
    expiryDate.setFullYear(expiryDate.getFullYear() + 5)

    // Generate QR code URL (placeholder - would be actual QR in production)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${cardNumber}`

    // Create card
    const { data: card, error } = await supabase
      .from('Card')
      .insert({
        cardNumber,
        cardHolder: validatedData.cardHolder,
        userId: validatedData.userId,
        cvv,
        expiryDate: expiryDate.toISOString(),
        url: qrUrl,
        points: 0,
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
      entityType: 'CARD',
      entityId: card.id,
      logType: 'CREATE',
      description: `Card ${cardNumber} created for user ${validatedData.cardHolder}`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ card })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any).role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = approveCardSchema.parse(body)

    const supabase = createServerClient()

    const newStatus = validatedData.approve ? 'ACTIVE' : 'BLOCKED'
    
    const { data: card, error } = await supabase
      .from('Card')
      .update({
        status: newStatus,
        approvedById: (session.user as any).id,
        updatedAt: new Date().toISOString()
      })
      .eq('id', validatedData.cardId)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'CARD',
      entityId: card.id,
      logType: validatedData.approve ? 'APPROVE' : 'BLOCK',
      description: `Card ${card.cardNumber} ${validatedData.approve ? 'approved' : 'blocked'} by admin`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ card })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
