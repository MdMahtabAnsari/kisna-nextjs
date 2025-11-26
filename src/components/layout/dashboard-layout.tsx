"use client";
import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Role, UserStatus } from '@/lib/schema/auth'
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
  X,
  Package,
   BookA
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SubMenuItem {
  label: string;
  href: string;
}

interface MenuItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  submenu?: SubMenuItem[];
}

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
const adminMenuItems: MenuItem[] = [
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
      { label: 'Add Card', href: '/admin/cards/new' },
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
      { label: "Shop Performance", href: '/admin/billing' },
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
const shopMenuItems: MenuItem[] = [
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
      { label: 'Add Card', href: '/shop/customers/cards/new' }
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
const customerMenuItems: MenuItem[] = [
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
    label:"Products",
    icon:Package,
    href:"/customer/products",
    submenu:[
      {label:"All Products",href:"/customer/products"},
      {label:"Add Product",href:"/customer/products/new"},
    ]
  },
  {
    label: 'Orders',
    icon: BookA,
    href: '/customer/orders',
    submenu: [
      { label: 'All Orders', href: '/customer/orders' },
    ]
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
  const [isMobile, setIsMobile] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  // Handle screen size changes
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024 // lg breakpoint
      setIsMobile(mobile)
      if (mobile) {
        setSidebarOpen(false) // Close sidebar on mobile by default
      }
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  let menuItems: MenuItem[] = []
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
      menuItems = adminMenuItems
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

  const handleMenuClick = (item: MenuItem) => {
    if (item.submenu) {
      // If sidebar is collapsed on desktop, expand it first
      if (!sidebarOpen && !isMobile) {
        setSidebarOpen(true)
      }
      toggleMenu(item.label)
    }
  }

  const handleSignOut = () => {
    router.push('/api/auth/signout')
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
    if (!sidebarOpen) {
      // Clear expanded menus when closing sidebar
      setExpandedMenus([])
    }
  }

  const closeSidebar = () => {
    if (isMobile) {
      setSidebarOpen(false)
      setExpandedMenus([])
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Implement search functionality here
      console.log('Searching for:', searchQuery)
    }
  }

  return (
    <div className="h-screen flex overflow-hidden bg-gray-50">
      {/* Mobile Search Modal */}
      {mobileSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
          <div className="bg-white p-4">
            <form onSubmit={handleSearch} className="flex items-center space-x-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search cards, users, transactions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 focus:ring-2 focus:ring-primary/20"
                  autoFocus
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileSearchOpen(false)}
                type="button"
              >
                <X className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "bg-white shadow-lg transition-all duration-300 ease-in-out z-50",
        isMobile
          ? "fixed left-0 top-0 h-full"
          : "flex-shrink-0",
        sidebarOpen ? "w-64" : isMobile ? "w-0" : "w-16",
        isMobile && !sidebarOpen && "overflow-hidden"
      )}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="border-b p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-primary text-primary-foreground flex-shrink-0">
                  <Store className="h-5 w-5" />
                </div>
                <div className={cn(
                  "ml-3 transition-all duration-300 ease-in-out overflow-hidden",
                  sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 ml-0"
                )}>
                  <h2 className="text-lg font-semibold whitespace-nowrap">Kisna Reward</h2>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">Card System</p>
                </div>
              </div>
              {/* Mobile Close Button */}
              {isMobile && sidebarOpen && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={closeSidebar}
                  className="lg:hidden"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-2 py-4">
            {/* User Info */}
            <div className={cn(
              "mb-6 rounded-lg bg-gray-50 transition-all duration-300 flex items-center",
              sidebarOpen ? "p-3 space-x-3" : "p-2 justify-center"
            )}>
              <Avatar className="h-8 w-8 flex-shrink-0">
                <AvatarImage src={user?.photo || ''} />
                <AvatarFallback>
                  {user?.name?.charAt(0) || 'A'}
                </AvatarFallback>
              </Avatar>
              <div className={cn(
                "flex-1 min-w-0 transition-all duration-300 ease-in-out overflow-hidden",
                sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
              )}>
                <p className="text-sm font-medium text-gray-900 truncate whitespace-nowrap">
                  {user?.name || 'Admin User'}
                </p>
                <Badge variant={roleBadgeVariant} className="text-xs mt-1">
                  {roleLabel}
                </Badge>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              {menuItems.map((item, index) => (
                <div key={index}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() => handleMenuClick(item)}
                        className={cn(
                          "w-full flex items-center rounded-lg text-sm font-medium transition-all duration-200 h-10",
                          pathname.startsWith(item.href)
                            ? "bg-primary text-primary-foreground"
                            : "text-gray-700 hover:bg-gray-100",
                          sidebarOpen ? "px-3 justify-between" : "px-2 justify-center"
                        )}
                      >
                        <div className="flex items-center space-x-3">
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          {sidebarOpen && (
                            <span className="transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap">
                              {item.label}
                            </span>
                          )}
                        </div>
                        {sidebarOpen && (
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-all duration-300 flex-shrink-0",
                              expandedMenus.includes(item.label) && "rotate-180"
                            )}
                          />
                        )}
                      </button>
                      {/* Submenu */}
                      {sidebarOpen && expandedMenus.includes(item.label) && (
                        <div className="ml-8 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                          {item.submenu.map((subItem, subIndex) => (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              onClick={closeSidebar}
                              className={cn(
                                "block rounded-md px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 whitespace-nowrap transition-colors duration-150",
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
                    <Link href={item.href} onClick={closeSidebar}>
                      <div className={cn(
                        "w-full flex items-center rounded-lg text-sm font-medium transition-all duration-200 h-10",
                        pathname === item.href
                          ? "bg-primary text-primary-foreground"
                          : "text-gray-700 hover:bg-gray-100",
                        sidebarOpen ? "px-3 justify-start" : "px-2 justify-center"
                      )}>
                        <div className="flex items-center space-x-3">
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          {sidebarOpen && (
                            <span className="transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap">
                              {item.label}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Footer */}
          <div className="border-t p-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full h-10 transition-all duration-200",
                    sidebarOpen ? "px-3 justify-start" : "justify-center"
                  )}
                >
                  {sidebarOpen ? (
                    <div className="flex items-center space-x-3">
                      <Settings className="h-5 w-5 flex-shrink-0" />
                      <span className="transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap">
                        Account
                      </span>
                    </div>
                  ) : (
                    <Settings className="h-5 w-5 flex-shrink-0" />
                  )}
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
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b px-4 py-3 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleSidebar}
                className="hover:bg-gray-100 h-9 w-9 p-0"
              >
                <Menu className="h-4 w-4" />
              </Button>

              {/* Desktop Search */}
              <div className="hidden lg:block">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search cards, users, transactions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-96 pl-10 focus:ring-2 focus:ring-primary/20"
                  />
                </form>
              </div>

              {/* Mobile Search Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileSearchOpen(true)}
                className="lg:hidden hover:bg-gray-100 h-9 w-9 p-0"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <Badge variant={roleBadgeVariant} className="hidden sm:inline-flex text-xs">
                {roleLabel}
              </Badge>
              <span className="text-sm text-gray-600 hidden md:block">
                {new Date().toLocaleDateString()}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="hover:bg-gray-50 h-8 px-2 sm:px-3"
              >
                <LogOut className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2" />
                <span className="hidden sm:inline text-xs sm:text-sm">Sign Out</span>
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
