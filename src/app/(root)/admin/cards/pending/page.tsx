'use client';
import { useRouter } from 'next/navigation'
import { CardsTable } from '@/components/card/pending/card-table'
import { Header } from '@/components/header'
import { ArrowLeft } from 'lucide-react';


export default function PendingCardsPage() {
  const router = useRouter()


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        title="Pending Cards"
        subtitle="Review and manage pending card applications"
        actions={
          [
            {
              label: "Back to Cards",
              onClick: () => router.push('/admin/cards'),
              icon: ArrowLeft
            }
          ]
        }
      />
      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <CardsTable />
      </main>
    </div>
  )
}
