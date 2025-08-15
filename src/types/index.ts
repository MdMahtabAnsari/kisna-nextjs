// Database Enums
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
  SHOP_OWNER = 'SHOP_OWNER'
}

export enum UserStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  BLOCKED = 'BLOCKED'
}

export enum ShopStatus {
  RUNNING = 'RUNNING',
  CLOSED = 'CLOSED',
  MAINTENANCE = 'MAINTENANCE'
}

export enum CardStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
  EXPIRED = 'EXPIRED'
}

export enum CardType {
  GOLD = 'GOLD',
  SILVER = 'SILVER',
  PLATINUM = 'PLATINUM'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export enum DocumentType {
  PHOTO = 'PHOTO',
  AADHAAR_FRONT = 'AADHAAR_FRONT',
  AADHAAR_BACK = 'AADHAAR_BACK'
}

export enum EntityType {
  USER = 'USER',
  SHOP = 'SHOP',
  CARD = 'CARD',
  TRANSACTION = 'TRANSACTION',
  RECHARGE = 'RECHARGE',
  DOCUMENT = 'DOCUMENT',
  OTP = 'OTP',
  LOG = 'LOG',
  PAYMENT = 'PAYMENT'
}

export enum LogType {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  APPROVE = 'APPROVE',
  LOGIN = 'LOGIN',
  BLOCK = 'BLOCK',
  UNBLOCK = 'UNBLOCK'
}

export enum OTPMethod {
  SMS = 'SMS',
  EMAIL = 'EMAIL'
}

// Database Tables
export interface User {
  id: string
  email: string
  name: string
  phone: string
  userId: string
  aadhaarNumber?: string
  photo?: string
  password: string
  role: Role
  status: UserStatus
  createdAt: string
  updatedAt: string
  createdById?: string
  approvedById?: string
}

export interface Shop {
  id: string
  name: string
  address: string
  phone: string
  description?: string
  ownerId: string
  status: ShopStatus
  createdAt: string
  updatedAt: string
  owner?: User
}

export interface Card {
  id: string
  cardNumber: string
  customerId: string
  status: CardStatus
  cardType: CardType
  balance: number
  points: number
  expiryDate: string
  issueDate: string
  lastUsedAt?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  customer?: User
}

export interface Recharge {
  id: string
  cardId: string
  amount: number
  points: number
  rechargeById: string
  shopId: string
  createdAt: string
  updatedAt: string
  card?: Card
  rechargeBy?: User
  shop?: Shop
}

export interface Payment {
  id: string
  paymentId?: string
  orderId: string
  amount: number
  status: PaymentStatus
  cardId: string
  rechargeId: string
  createdAt: string
  updatedAt: string
  card?: Card
  recharge?: Recharge
}

export interface Transaction {
  id: string
  cardId: string
  productName: string
  productPrice: number
  pointsUsed: number
  shopId: string
  userId: string
  createdAt: string
  updatedAt: string
  card?: Card
  shop?: Shop
  user?: User
}

export interface Document {
  id: string
  url: string
  type: DocumentType
  userId: string
  createdAt: string
  updatedAt: string
  user?: User
}

export interface Log {
  id: string
  entityType: EntityType
  entityId: string
  logType: LogType
  description?: string
  performedById: string
  beforeChange?: JSON
  afterChange?: JSON
  createdAt: string
  updatedAt: string
  performedBy?: User
}

export interface OTP {
  id: string
  userId: string
  method: OTPMethod
  otp: string
  createdAt: string
  expiresAt: string
  isUsed: boolean
  user?: User
}

// ERP Billing View
export interface ERPBilling {
  shopId: string
  shopName: string
  userId: string
  userName: string
  totalAmount: number
  totalPointsUsed: number
  totalTransactions: number
  firstPurchase: string
  lastPurchase: string
}

// Form Types
export interface CreateUserForm {
  email: string
  name: string
  phone: string
  userId: string
  aadhaarNumber?: string
  password: string
  role: Role
}

export interface CreateShopForm {
  name: string
  ownerId: string
}

export interface CreateCardForm {
  cardHolder: string
  aadhaarNumber: string
  phone: string
  email?: string
  photo?: File
  aadhaarFront?: File
  aadhaarBack?: File
}

export interface RechargeForm {
  cardNumber: string
  points: number
}

export interface TransactionForm {
  cardNumber: string
  productName: string
  productPrice: number
  pointsUsed: number
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Dashboard Statistics
export interface AdminDashboardStats {
  totalCards: number
  totalRecharge: number
  totalTransactions: number
  activeShops: number
}

export interface ShopOwnerDashboardStats {
  todayTransactions: number
  todayRecharge: number
  totalCards: number
  shopStatus: ShopStatus
}

export interface CustomerDashboardStats {
  cardPoints: number
  totalTransactions: number
  totalRecharge: number
  cardStatus: CardStatus
}
