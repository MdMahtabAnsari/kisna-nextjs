'use client'


import { useRouter } from 'next/navigation'

import { toast } from 'sonner'
import { Download,ArrowLeft } from 'lucide-react'
import { Stats } from '@/components/recharge/stats'
import { RechargeTable } from '@/components/recharge/recharge-table'
import { Header } from "@/components/header"



export default function RechargeHistoryPage() {
  const router = useRouter()

  const handleExport = () => {
    toast.success('Export functionality is not implemented yet')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        title="Recharge History"
        subtitle="View all card recharge transactions"
        actions={[
          {
            label: "Export",
            onClick: handleExport,
            variant: "outline",
            icon: Download
          },
          {
            label: "Recharge Cards",
            onClick: () => router.push('/admin/recharge'),
            icon: ArrowLeft
          }
        ]}
      />

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Stats />

        {/* Filters and Search */}
        {/* <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search by card, name, or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Date filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Time</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="7days">Last 7 Days</SelectItem>
                  <SelectItem value="30days">Last 30 Days</SelectItem>
                </SelectContent>
              </Select>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="card">Card</SelectItem>
                  <SelectItem value="upi">UPI</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="SUCCESS">Success</SelectItem>
                  <SelectItem value="FAILED">Failed</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setDateFilter('all')
                  setMethodFilter('all')
                  setStatusFilter('all')
                }}
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card> */}
        <RechargeTable />
        {/* Transactions Table */}
        {/* <Card>
          <CardHeader>
            <CardTitle>Recharge Transactions ({filteredTransactions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Card Number</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Points</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Processed By</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="font-medium">{transaction.id}</TableCell>
                      <TableCell>{transaction.cardNumber}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{transaction.customerName}</p>
                          <p className="text-sm text-gray-500">{transaction.userId}</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">
                        ₹{transaction.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="font-medium text-blue-600">
                        {transaction.pointsAdded} pts
                      </TableCell>
                      <TableCell>{getMethodBadge(transaction.method)}</TableCell>
                      <TableCell>
                        {new Date(transaction.transactionDate).toLocaleDateString('en-IN')} <br />
                        <span className="text-sm text-gray-500">
                          {new Date(transaction.transactionDate).toLocaleTimeString('en-IN')}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{transaction.processedBy}</TableCell>
                      <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {transaction.note || '-'}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredTransactions.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <History className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No recharge transactions found</p>
              </div>
            )}
          </CardContent>
        </Card> */}
      </div>
    </div>
  )
}
