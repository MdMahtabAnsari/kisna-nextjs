import { createClient } from '@supabase/supabase-js'
import { createBrowserClient } from '@supabase/ssr'

// Provide default values when environment variables are missing (for demo mode)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-key'

// Client-side Supabase client
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

// Server-side Supabase client (for API routes)
export const createServerClient = () => {
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY || 'demo-service-role-key',
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    }
  )
}

// Database helper functions
export const dbHelpers = {
  // Users
  async getUsers(filters?: { role?: string; status?: string }) {
    let query = supabase.from('users').select('*')
    
    if (filters?.role) {
      query = query.eq('role', filters.role)
    }
    if (filters?.status) {
      query = query.eq('is_active', filters.status === 'active')
    }
    
    return query.order('created_at', { ascending: false })
  },

  async getUserById(id: string) {
    return supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
  },

  async getUserByEmail(email: string) {
    return supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single()
  },

  // Shops
  async getShops(ownerId?: string) {
    let query = supabase
      .from('shops')
      .select(`
        *,
        owner:users(*)
      `)
    
    if (ownerId) {
      query = query.eq('owner_id', ownerId)
    }
    
    return query.order('created_at', { ascending: false })
  },

  // Cards
  async getCards(filters?: { customerId?: string; status?: string; shopId?: string }) {
    let query = supabase
      .from('cards')
      .select(`
        *,
        customer:users(*)
      `)
    
    if (filters?.customerId) {
      query = query.eq('customer_id', filters.customerId)
    }
    if (filters?.status) {
      query = query.eq('status', filters.status)
    }
    
    return query.order('created_at', { ascending: false })
  },

  async getCardByNumber(cardNumber: string) {
    return supabase
      .from('cards')
      .select(`
        *,
        customer:users(*)
      `)
      .eq('card_number', cardNumber)
      .single()
  },

  // Recharges
  async getRecharges(filters?: { cardId?: string; shopId?: string; dateFrom?: string; dateTo?: string }) {
    let query = supabase
      .from('recharge')
      .select(`
        *,
        card:cards(*),
        processed_by:users(*)
      `)
    
    if (filters?.cardId) {
      query = query.eq('card_id', filters.cardId)
    }
    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom)
    }
    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo)
    }
    
    return query.order('created_at', { ascending: false })
  },

  // Transactions
  async getTransactions(filters?: { 
    cardId?: string; 
    shopId?: string; 
    customerId?: string; 
    dateFrom?: string; 
    dateTo?: string 
  }) {
    let query = supabase
      .from('transactions')
      .select(`
        *,
        card:cards(*),
        shop:shops(*),
        created_by:users(*)
      `)
    
    if (filters?.cardId) {
      query = query.eq('card_id', filters.cardId)
    }
    if (filters?.shopId) {
      query = query.eq('shop_id', filters.shopId)
    }
    if (filters?.customerId) {
      // For customer transactions, filter by card ownership
      const { data: customerCards } = await supabase
        .from('cards')
        .select('id')
        .eq('customer_id', filters.customerId)
      
      if (customerCards && customerCards.length > 0) {
        const cardIds = customerCards.map(card => card.id)
        query = query.in('card_id', cardIds)
      }
    }
    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom)
    }
    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo)
    }
    
    return query.order('created_at', { ascending: false })
  },

  // Logs
  async getLogs(filters?: { 
    resourceType?: string; 
    resourceId?: string; 
    userId?: string;
    dateFrom?: string; 
    dateTo?: string 
  }) {
    let query = supabase
      .from('system_logs')
      .select(`
        *,
        user:users(*)
      `)
    
    if (filters?.resourceType) {
      query = query.eq('resource_type', filters.resourceType)
    }
    if (filters?.resourceId) {
      query = query.eq('resource_id', filters.resourceId)
    }
    if (filters?.userId) {
      query = query.eq('user_id', filters.userId)
    }
    if (filters?.dateFrom) {
      query = query.gte('created_at', filters.dateFrom)
    }
    if (filters?.dateTo) {
      query = query.lte('created_at', filters.dateTo)
    }
    
    return query.order('created_at', { ascending: false })
  },

  // Dashboard Stats
  async getAdminDashboardStats() {
    const [cardsResult, rechargesResult, transactionsResult, shopsResult] = await Promise.all([
      supabase.from('cards').select('id', { count: 'exact' }),
      supabase.from('recharge').select('amount.sum()'),
      supabase.from('transactions').select('id', { count: 'exact' }),
      supabase.from('shops').select('id', { count: 'exact' }).eq('is_active', true)
    ])

    return {
      totalCards: cardsResult.count || 0,
      totalRecharge: rechargesResult.data?.[0]?.sum || 0,
      totalTransactions: transactionsResult.count || 0,
      activeShops: shopsResult.count || 0
    }
  },

  async getShopOwnerDashboardStats(shopId: string) {
    const today = new Date().toISOString().split('T')[0]
    
    const [transactionsResult, rechargesResult, cardsResult, shopResult] = await Promise.all([
      supabase
        .from('transactions')
        .select('id', { count: 'exact' })
        .eq('shop_id', shopId)
        .gte('created_at', today),
      supabase
        .from('recharge')
        .select('amount.sum()')
        .gte('created_at', today),
      supabase
        .from('cards')
        .select('id', { count: 'exact' })
        .eq('status', 'ACTIVE'),
      supabase
        .from('shops')
        .select('is_active')
        .eq('id', shopId)
        .single()
    ])

    return {
      todayTransactions: transactionsResult.count || 0,
      todayRecharge: rechargesResult.data?.[0]?.sum || 0,
      totalCards: cardsResult.count || 0,
      shopStatus: shopResult.data?.is_active ? 'ACTIVE' : 'INACTIVE'
    }
  },

  async getCustomerDashboardStats(customerId: string) {
    // First get the customer's card
    const cardResult = await supabase
      .from('cards')
      .select('id, points, status, balance')
      .eq('customer_id', customerId)
      .eq('status', 'ACTIVE')
      .single()

    if (!cardResult.data) {
      return {
        cardPoints: 0,
        cardBalance: 0,
        totalTransactions: 0,
        totalRecharge: 0,
        cardStatus: 'PENDING'
      }
    }

    const [transactionsResult, rechargesResult] = await Promise.all([
      supabase
        .from('transactions')
        .select('id', { count: 'exact' })
        .eq('card_id', cardResult.data.id),
      supabase
        .from('recharge')
        .select('amount.sum()')
        .eq('card_id', cardResult.data.id)
    ])

    return {
      cardPoints: cardResult.data.points || 0,
      cardBalance: cardResult.data.balance || 0,
      totalTransactions: transactionsResult.count || 0,
      totalRecharge: rechargesResult.data?.[0]?.sum || 0,
      cardStatus: cardResult.data.status || 'PENDING'
    }
  }
}
