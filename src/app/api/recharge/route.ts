import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/options'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'
import { DEMO_MODE, demoRecharges, demoCards } from '@/lib/demo-data'

const rechargeSchema = z.object({
  cardNumber: z.string(),
  points: z.number().positive(),
  shopId: z.string().uuid()
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Demo mode - return demo recharges
    if (DEMO_MODE) {
      const userRole = (session.user as any).role
      const userId = (session.user as any).id

      let recharges = demoRecharges

      // Filter based on role
      if (userRole === 'USER') {
        recharges = recharges.filter(recharge => recharge.card?.customerId === userId)
      } else if (userRole === 'SHOP_OWNER') {
        recharges = recharges.filter(recharge => recharge.rechargeById === userId || recharge.shopId === '1') // Demo shop
      }

      return NextResponse.json({ recharges })
    }

    const supabase = createServerClient()
    const { searchParams } = new URL(request.url)
    const cardId = searchParams.get('cardId')
    const shopId = searchParams.get('shopId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')

    let query = supabase
      .from('Recharge')
      .select(`
        *,
        card:Card(cardNumber, cardHolder, user:User(name)),
        rechargeBy:User!rechargeById(name),
        shop:Shop(name)
      `)
      .order('createdAt', { ascending: false })

    // Role-based filtering
    const userRole = (session.user as any).role
    if (userRole === 'USER') {
      // Users can only see their own recharges
      const { data: userCards } = await supabase
        .from('Card')
        .select('id')
        .eq('userId', (session.user as any).id)
      
      const cardIds = userCards?.map(card => card.id) || []
      if (cardIds.length > 0) {
        query = query.in('cardId', cardIds)
      } else {
        return NextResponse.json({ recharges: [] })
      }
    } else if (userRole === 'SHOP_OWNER') {
      // Shop owners can see recharges for their shop
      const { data: shop } = await supabase
        .from('Shop')
        .select('id')
        .eq('ownerId', (session.user as any).id)
        .single()
      
      if (shop) {
        query = query.eq('shopId', shop.id)
      } else {
        return NextResponse.json({ recharges: [] })
      }
    }

    if (cardId) query = query.eq('cardId', cardId)
    if (shopId && userRole === 'ADMIN') query = query.eq('shopId', shopId)
    if (dateFrom) query = query.gte('createdAt', dateFrom)
    if (dateTo) query = query.lte('createdAt', dateTo)

    const { data: recharges, error } = await query

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ recharges })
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
    const validatedData = rechargeSchema.parse(body)

    // Demo mode - simulate recharge
    if (DEMO_MODE) {
      const card = demoCards.find(c => c.cardNumber === validatedData.cardNumber)
      if (!card) {
        return NextResponse.json({ error: 'Card not found' }, { status: 404 })
      }

      if (card.status !== 'ACTIVE') {
        return NextResponse.json({ error: 'Card is not active' }, { status: 400 })
      }

      // Check permissions
      const userRole = (session.user as any).role
      if (userRole === 'USER' && card.customerId !== (session.user as any).id) {
        return NextResponse.json({ error: 'You can only recharge your own card' }, { status: 403 })
      }

      // Create demo recharge record
      const newRecharge = {
        id: `${Date.now()}`,
        cardId: card.id,
        points: validatedData.points,
        rechargeById: (session.user as any).id,
        shopId: validatedData.shopId || '1',
        createdAt: new Date().toISOString()
      }

      // Update card points in demo
      card.balance += validatedData.points
      
      return NextResponse.json({ 
        recharge: newRecharge,
        newCardPoints: card.balance,
        message: 'Recharge successful'
      })
    }

    const supabase = createServerClient()

    // Get card details
    const { data: card, error: cardError } = await supabase
      .from('Card')
      .select('id, userId, status, points')
      .eq('cardNumber', validatedData.cardNumber)
      .single()

    if (cardError || !card) {
      return NextResponse.json({ error: 'Card not found' }, { status: 404 })
    }

    if (card.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'Card is not active' }, { status: 400 })
    }

    // Check permissions
    const userRole = (session.user as any).role
    if (userRole === 'USER' && card.userId !== (session.user as any).id) {
      return NextResponse.json({ error: 'You can only recharge your own card' }, { status: 403 })
    }

    // For shop owners, verify they can recharge this card (shop relationship)
    if (userRole === 'SHOP_OWNER') {
      const { data: shop } = await supabase
        .from('Shop')
        .select('id')
        .eq('ownerId', (session.user as any).id)
        .single()
      
      if (!shop || shop.id !== validatedData.shopId) {
        return NextResponse.json({ error: 'You can only recharge cards for your shop' }, { status: 403 })
      }
    }

    // Create recharge record
    const { data: recharge, error: rechargeError } = await supabase
      .from('Recharge')
      .insert({
        cardId: card.id,
        points: validatedData.points,
        rechargeById: (session.user as any).id,
        shopId: validatedData.shopId
      })
      .select()
      .single()

    if (rechargeError) {
      return NextResponse.json({ error: rechargeError.message }, { status: 500 })
    }

    // Update card points
    const newPoints = card.points + validatedData.points
    const { error: updateError } = await supabase
      .from('Card')
      .update({ 
        points: newPoints,
        updatedAt: new Date().toISOString()
      })
      .eq('id', card.id)

    if (updateError) {
      // Rollback recharge if card update fails
      await supabase.from('Recharge').delete().eq('id', recharge.id)
      return NextResponse.json({ error: 'Failed to update card points' }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'RECHARGE',
      entityId: recharge.id,
      logType: 'CREATE',
      description: `Card ${validatedData.cardNumber} recharged with ${validatedData.points} points`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ 
      recharge,
      newCardPoints: newPoints,
      message: 'Recharge successful'
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
