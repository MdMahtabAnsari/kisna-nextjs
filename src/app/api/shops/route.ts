import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/options'
import { createServerClient } from '@/lib/supabase'
import { z } from 'zod'
import { ShopStatus } from '@/types'
import { DEMO_MODE, demoShops } from '@/lib/demo-data'

const createShopSchema = z.object({
  name: z.string().min(2),
  address: z.string().min(5),
  phone: z.string().min(10),
  description: z.string().optional(),
  ownerId: z.string().uuid(),
  status: z.enum(['RUNNING', 'CLOSED', 'MAINTENANCE'])
})

const updateShopSchema = z.object({
  shopId: z.string().uuid(),
  name: z.string().min(2).optional(),
  address: z.string().min(5).optional(),
  phone: z.string().min(10).optional(),
  description: z.string().optional(),
  ownerId: z.string().uuid().optional(),
  status: z.enum(['RUNNING', 'CLOSED', 'MAINTENANCE']).optional()
})

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userRole = (session.user as any).role
    const userId = (session.user as any).id

    // Demo mode - return demo shops
    if (DEMO_MODE) {
      let shops = demoShops

      // Filter based on role
      if (userRole === 'SHOP_OWNER') {
        shops = shops.filter(shop => shop.ownerId === userId)
      }

      return NextResponse.json({ shops })
    }

    const supabase = createServerClient()

    let query = supabase
      .from('Shop')
      .select(`
        id,
        name,
        address,
        phone,
        description,
        ownerId,
        status,
        createdAt,
        updatedAt,
        owner:User(id, name, userId, email, phone)
      `)

    // For shop owners, only show their own shop
    if (userRole === 'SHOP_OWNER') {
      query = query.eq('ownerId', userId)
    }

    const { data: shops, error } = await query.order('createdAt', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ shops })
  } catch (error) {
    console.error('Get shops error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createShopSchema.parse(body)

    const supabase = createServerClient()

    // Check if owner is a shop owner role
    const { data: owner, error: ownerError } = await supabase
      .from('User')
      .select('id, role')
      .eq('id', validatedData.ownerId)
      .eq('role', 'SHOP_OWNER')
      .single()

    if (ownerError || !owner) {
      return NextResponse.json({ error: 'Invalid shop owner selected' }, { status: 400 })
    }

    // Check if owner already has a shop
    const { data: existingShop } = await supabase
      .from('Shop')
      .select('id')
      .eq('ownerId', validatedData.ownerId)
      .single()

    if (existingShop) {
      return NextResponse.json({ error: 'Shop owner already has a shop assigned' }, { status: 400 })
    }

    // Create shop
    const { data: shop, error } = await supabase
      .from('Shop')
      .insert({
        ...validatedData,
        status: validatedData.status as ShopStatus
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'SHOP',
      entityId: shop.id,
      logType: 'CREATE',
      description: `Shop ${shop.name} created`,
      performedById: (session.user as any).id
    })

    return NextResponse.json({ shop })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    
    console.error('Create shop error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = updateShopSchema.parse(body)
    const { shopId, ...originalUpdates } = validatedData
    let updates = originalUpdates

    const supabase = createServerClient()
    const userRole = (session.user as any).role
    const userId = (session.user as any).id

    // Check permissions
    if (userRole === 'SHOP_OWNER') {
      // Shop owners can only update their own shop and limited fields
      const { data: shop } = await supabase
        .from('Shop')
        .select('ownerId')
        .eq('id', shopId)
        .single()

      if (!shop || shop.ownerId !== userId) {
        return NextResponse.json({ error: 'You can only update your own shop' }, { status: 403 })
      }

      // Shop owners can only update certain fields
      const allowedUpdates = {
        ...(updates.description && { description: updates.description })
      }
      
      if (Object.keys(allowedUpdates).length === 0) {
        return NextResponse.json({ error: 'No valid updates provided' }, { status: 400 })
      }

      updates = allowedUpdates
    } else if (userRole !== 'ADMIN') {
      return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 })
    }

    // Update shop
    const { data: shop, error } = await supabase
      .from('Shop')
      .update({
        ...updates,
        updatedAt: new Date().toISOString()
      })
      .eq('id', shopId)
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Log activity
    await supabase.from('Log').insert({
      entityType: 'SHOP',
      entityId: shopId,
      logType: 'UPDATE',
      description: `Shop ${shop.name} updated`,
      performedById: userId
    })

    return NextResponse.json({ shop })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation failed', details: error.issues }, { status: 400 })
    }
    
    console.error('Update shop error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
