"use client";
import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Role, UserStatus } from '@/lib/schema/auth'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LayoutDashboard,
  Users,
  CreditCard,
  ShoppingCart,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  Search,
  Store,
  FileText,
  Wallet,
  ChevronDown,
  Home,
  History,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface DashboardLayoutProps {
  children: React.ReactNode
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    userId?: string | null;
    photo?: string | null;
    role?: Role;
    status?: UserStatus;
  }
}

// Admin Menu Items
const adminMenuItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/admin/dashboard',
  },
  {
    label: 'Cards',
    icon: CreditCard,
    href: '/admin/cards',
    submenu: [
      { label: 'All Cards', href: '/admin/cards' },
      { label: 'Pending Approval', href: '/admin/cards/pending' },
      { label: 'QR Scan Lookup', href: '/admin/cards/scan' },
    ]
  },
  {
    label: 'Users & Shops',
    icon: Users,
    href: '/admin/users',
    submenu: [
      { label: 'All Users', href: '/admin/users' },
      { label: 'Add User', href: '/admin/users/new' },
      { label: 'All Shops', href: '/admin/shops' },
      { label: 'Add Shop', href: '/admin/shops/new' },
    ]
  },
  {
    label: 'Recharge',
    icon: Wallet,
    href: '/admin/recharge',
    submenu: [
      { label: 'Recharge Cards', href: '/admin/recharge' },
      { label: 'Recharge History', href: '/admin/recharge/history' },
    ]
  },
  {
    label: 'Transactions',
    icon: ShoppingCart,
    href: '/admin/transactions',
  },
  {
    label: 'ERP Billing',
    icon: BarChart3,
    href: '/admin/billing',
    submenu: [
      { label: 'Shop-wise Billing', href: '/admin/billing/shops' },
      { label: 'Date-wise Reports', href: '/admin/billing/reports' },
      { label: 'Card Activity', href: '/admin/billing/activity' },
    ]
  },
  {
    label: 'Reports',
    icon: FileText,
    href: '/admin/reports',
  },
  {
    label: 'Settings',
    icon: Settings,
    href: '/admin/settings',
  },
]

// Shop Owner Menu Items
const shopMenuItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    href: '/shop/dashboard',
  },
  {
    label: 'Customers',
    icon: Users,
    href: '/shop/customers',
    submenu: [
      { label: 'Add Customer', href: '/shop/customers/new' },
      { label: 'View Cards', href: '/shop/customers' },
      { label: 'Search Cards', href: '/shop/customers/search' },
    ]
  },
  {
    label: 'Recharge',
    icon: Wallet,
    href: '/shop/recharge',
    submenu: [
      { label: 'Recharge Cards', href: '/shop/recharge' },
      { label: 'Recharge History', href: '/shop/recharge/history' },
    ]
  },
  {
    label: 'Transactions',
    icon: ShoppingCart,
    href: '/shop/transactions',
    submenu: [
      { label: 'New Transaction', href: '/shop/transactions/new' },
      { label: 'All Transactions', href: '/shop/transactions' },
    ]
  },
  {
    label: 'ERP Billing',
    icon: BarChart3,
    href: '/shop/billing',
  },
  {
    label: 'Settings',
    icon: Settings,
    href: '/shop/settings',
  },
]

// Customer Menu Items
const customerMenuItems = [
  {
    label: 'My Dashboard',
    icon: Home,
    href: '/customer/dashboard',
  },
  {
    label: 'Recharge',
    icon: Wallet,
    href: '/customer/recharge',
    submenu: [
      { label: 'Recharge Card', href: '/customer/recharge' },
      { label: 'Recharge History', href: '/customer/recharge/history' },
    ]
  },
  {
    label: 'Transactions',
    icon: History,
    href: '/customer/transactions',
  },
  {
    label: 'Settings',
    icon: Settings,
    href: '/customer/settings',
  },
]


export default function DashboardLayout({ children, user }: DashboardLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedMenus, setExpandedMenus] = useState<string[]>([])




  let menuItems = []
  let roleLabel = ''
  let roleBadgeVariant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default'

  switch (user?.role) {
    case 'ADMIN':
      menuItems = adminMenuItems
      roleLabel = 'Administrator'
      roleBadgeVariant = 'destructive'
      break
    case 'SHOP_OWNER':
      menuItems = shopMenuItems
      roleLabel = 'Shop Owner'
      roleBadgeVariant = 'default'
      break
    case 'USER':
      menuItems = customerMenuItems
      roleLabel = 'Customer'
      roleBadgeVariant = 'secondary'
      break
    default:
      // router.push('/auth/signin')
      // return null
      menuItems = adminMenuItems // Default to admin menu for testing
      roleLabel = 'Admin'
      roleBadgeVariant = 'destructive'
      break
  }

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev =>
      prev.includes(label)
        ? prev.filter(item => item !== label)
        : [...prev, label]
    )
  }

  const handleSignOut = () => {
    router.push('/api/auth/signout')
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        sidebarOpen ? "w-64" : "w-16"
      )}>
        <Sidebar className="fixed left-0 top-0 z-40 h-full w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out">
          {/* Header */}
          <SidebarHeader>
            <div className="flex items-center space-x-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
                <Store className="h-4 w-4" />
              </div>
              {sidebarOpen && (
                <div>
                  <h2 className="text-lg font-semibold">Kisna Reward</h2>
                  <p className="text-xs text-muted-foreground">Card System</p>
                </div>
              )}
            </div>
          </SidebarHeader>

          {/* Content */}
          <SidebarContent>
            {/* User Info */}
            <div className="mb-6 rounded-lg bg-gray-50 p-3">
              <div className="flex items-center space-x-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <AvatarImage src={user?.photo || ''} />
                    {user?.name?.charAt(0) || 'A'}
                  </AvatarFallback>
                </Avatar>
                {sidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {user?.name || 'Admin User'}
                    </p>
                    <Badge variant={roleBadgeVariant} className="text-xs">
                      {roleLabel}
                    </Badge>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              <SidebarMenu>
                {menuItems.map((item, index) => (
                  <SidebarMenuItem key={index}>
                    {item.submenu ? (
                      <>
                        <SidebarMenuButton
                          onClick={() => toggleMenu(item.label)}
                          variant={pathname.startsWith(item.href) ? 'active' : 'default'}
                          className="w-full justify-between"
                        >
                          <div className="flex items-center space-x-3">
                            <item.icon className="h-4 w-4" />
                            {sidebarOpen && <span>{item.label}</span>}
                          </div>
                          {sidebarOpen && (
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                expandedMenus.includes(item.label) && "rotate-180"
                              )}
                            />
                          )}
                        </SidebarMenuButton>
                        {expandedMenus.includes(item.label) && sidebarOpen && (
                          <div className="ml-6 mt-1 space-y-1">
                            {item.submenu.map((subItem, subIndex) => (
                              <Link
                                key={subIndex}
                                href={subItem.href}
                                className={cn(
                                  "block rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                                  pathname === subItem.href && "bg-gray-100 text-gray-900 font-medium"
                                )}
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link href={item.href}>
                        <SidebarMenuButton
                          variant={pathname === item.href ? 'active' : 'default'}
                          className="w-full"
                        >
                          <div className="flex items-center space-x-3">
                            <item.icon className="h-4 w-4" />
                            {sidebarOpen && <span>{item.label}</span>}
                          </div>
                        </SidebarMenuButton>
                      </Link>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </nav>
          </SidebarContent>

          {/* Footer */}
          <SidebarFooter>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="w-full justify-start">
                  <Settings className="h-4 w-4" />
                  {sidebarOpen && <span className="ml-2">Account</span>}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-4 w-4" />
              </Button>

              <div className="hidden md:block">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search cards, users, transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-96 pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant={roleBadgeVariant}>
                {roleLabel}
              </Badge>
              <span className="text-sm text-gray-600">
                {new Date().toLocaleDateString()}
              </span>
              <Button variant="outline" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
