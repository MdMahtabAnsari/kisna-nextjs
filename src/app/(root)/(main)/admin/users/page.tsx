import { UserTable } from '@/components/user/user-table'


export default function UsersManagement() {

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}


      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <UserTable />
      </main>
    </div>
  )
}
