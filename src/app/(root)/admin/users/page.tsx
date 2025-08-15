'use client'
import { Header } from '@/components/header'
import { useRouter } from 'next/navigation'
import { UserTable } from '@/components/user/user-table'

export default function UsersManagement() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        title="Users Management"
        subtitle='Manage user accounts and permissions'
        onBack={() => router.push('/admin/dashboard')}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <UserTable />
      </main>
    </div>
  )
}
