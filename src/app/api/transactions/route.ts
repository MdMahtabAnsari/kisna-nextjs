import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/options'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'

const transactionSchema = z.object({
  cardNumber: z.string(),
  productName: z.string().min(1),
  productPrice: z.number().positive(),
  pointsUsed: z.number().min(0),
  shopId: z.string().uuid()
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const cardId = searchParams.get('cardId')
    const shopId = searchParams.get('shopId')
    const userId = searchParams.get('userId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')

    let query = supabase
      .from('Transaction')
      .select(`
        *,
        card:Card(cardNumber, cardHolder, user:User(name)),
        shop:Shop(name),
        user:User(name)
      `)
      .order('createdAt', { ascending: false })

    // Role-based filtering
    const userRole = (session.user as any).role
    if (userRole === 'USER') {
      query = query.eq('userId', (session.user as any).id)
    } else if (userRole === 'SHOP_OWNER') {
      const { data: shop } = await supabase
        .from('Shop')
        .select('id')
        .eq('ownerId', (session.user as any).id)
        .single()
      
      if (shop) {
        query = query.eq('shopId', shop.id)
      } else {
        return NextResponse.json({ transactions: [] })
      }
    }

    if (cardId) query = query.eq('cardId', cardId)
    if (shopId && userRole === 'ADMIN') query = query.eq('shopId', shopId)
    if (userId && userRole === 'ADMIN') query = query.eq('userId', userId)
    if (dateFrom) query = query.gte('createdAt', dateFrom)
    if (dateTo) query = query.lte('createdAt', dateTo)

    const { data: transactions, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ transactions })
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
    const validatedData = transactionSchema.parse(body)

    const supabase = createServerClient()

    // Get card details
    const { data: card, error: cardError } = await supabase
      .from('Card')
      .select('id, userId, status, points, user:User(name)')
      .eq('cardNumber', validatedData.cardNumber)
      .single()

    if (cardError || !card) {
      return NextResponse.json({ error: 'Card not found' }, { status: 404 })
    }

    if (card.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'Card is not active' }, { status: 400 })
    }

    if (card.points < validatedData.pointsUsed) {
      return NextResponse.json({ error: 'Insufficient points on card' }, { status: 400 })
    }

    // Verify shop permission for shop owners
    const userRole = (session.user as any).role
    if (userRole === 'SHOP_OWNER') {
      const { data: shop } = await supabase
        .from('Shop')
        .select('id')
        .eq('ownerId', (session.user as any).id)
        .single()
      
      if (!shop || shop.id !== validatedData.shopId) {
        return NextResponse.json({ error: 'You can only create transactions for your shop' }, { status: 403 })
      }
    }

    // Create transaction
    const { data: transaction, error: transactionError } = await supabase
      .from('Transaction')
      .insert({
        cardId: card.id,
        productName: validatedData.productName,
        productPrice: validatedData.productPrice,
        pointsUsed: validatedData.pointsUsed,
        shopId: validatedData.shopId,
        userId: card.userId
      })
      .select()
      .single()

    if (transactionError) {
      return NextResponse.json({ error: transactionError.message }, { status: 500 })
    }

    // Update card points
    const newPoints = card.points - validatedData.pointsUsed
    const { error: updateError } = await supabase
      .from('Card')
      .update({ 
        points: newPoints,
        updatedAt: new Date().toISOString()
      })
      .eq('id', card.id)

    if (updateError) {
      // Rollback transaction if card update fails
      await supabase.from('Transaction').delete().eq('id', transaction.id)
      return NextResponse.json({ error: 'Failed to update card points' }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'TRANSACTION',
      entityId: transaction.id,
      logType: 'CREATE',
      description: `Transaction for ${validatedData.productName} - ₹${validatedData.productPrice}, ${validatedData.pointsUsed} points used`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ 
      transaction,
      newCardPoints: newPoints,
      message: 'Transaction created successfully'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
