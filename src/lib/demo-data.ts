// Demo data for testing without Supabase
export const DEMO_MODE = true

export const demoUsers = [
  {
    id: '1',
    userId: 'admin',
    email: 'admin@kisna.com',
    name: 'Admin User',
    phone: '9876543210',
    password: '$2a$12$LQv3c1yqBWVHxkd0LQ4YCu.ztMNUgkOWdihO/eUIvs1w8z8QVzDXa', // password: admin123
    role: 'ADMIN',
    status: 'APPROVED',
    aadhaarNumber: '123456789012',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    userId: 'shop1',
    email: 'shop@kisna.com',
    name: 'Shop Owner',
    phone: '9876543211',
    password: '$2a$12$LQv3c1yqBWVHxkd0LQ4YCu.ztMNUgkOWdihO/eUIvs1w8z8QVzDXa', // password: admin123
    role: 'SHOP_OWNER',
    status: 'APPROVED',
    aadhaarNumber: '123456789013',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    userId: 'customer1',
    email: 'customer@kisna.com',
    name: 'John Customer',
    phone: '9876543212',
    password: '$2a$12$LQv3c1yqBWVHxkd0LQ4YCu.ztMNUgkOWdihO/eUIvs1w8z8QVzDXa', // password: admin123
    role: 'USER',
    status: 'APPROVED',
    aadhaarNumber: '123456789014',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

export const demoShops = [
  {
    id: '1',
    name: 'Demo Shop 1',
    address: '123 Main Street, City, State 12345',
    phone: '9876543210',
    description: 'A demo shop for testing',
    ownerId: '2',
    status: 'RUNNING',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
]

export const demoCards = [
  {
    id: '1',
    cardNumber: 'KC17541465001',
    customerId: '3',
    status: 'ACTIVE',
    cardType: 'GOLD',
    balance: 1000,
    points: 1500,
    expiryDate: '2029-12-31',
    issueDate: '2024-01-01',
    lastUsedAt: '2024-01-15T10:30:00Z',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    customer: demoUsers[2] // John Customer
  }
]

export const demoRecharges = [
  {
    id: '1',
    cardId: '1',
    amount: 500,
    points: 500,
    rechargeById: '2',
    shopId: '1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    card: demoCards[0],
    rechargeBy: demoUsers[1], // Shop Owner
    shop: demoShops[0]
  },
  {
    id: '2',
    cardId: '1',
    amount: 1000,
    points: 1000,
    rechargeById: '3',
    shopId: '1',
    createdAt: '2024-01-10T15:30:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
    card: demoCards[0],
    rechargeBy: demoUsers[2], // Customer (self-recharge)
    shop: demoShops[0]
  }
]

export const demoTransactions = [
  {
    id: '1',
    cardId: '1',
    productName: 'Coffee',
    productPrice: 50,
    pointsUsed: 50,
    shopId: '1',
    userId: '3',
    createdAt: '2024-01-15T11:00:00Z',
    updatedAt: '2024-01-15T11:00:00Z',
    card: demoCards[0],
    shop: demoShops[0],
    user: demoUsers[2]
  },
  {
    id: '2',
    cardId: '1',
    productName: 'Sandwich',
    productPrice: 100,
    pointsUsed: 100,
    shopId: '1',
    userId: '3',
    createdAt: '2024-01-14T12:30:00Z',
    updatedAt: '2024-01-14T12:30:00Z',
    card: demoCards[0],
    shop: demoShops[0],
    user: demoUsers[2]
  }
]
