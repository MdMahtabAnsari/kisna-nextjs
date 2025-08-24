'use client'

// import { Button } from '@/components/ui/button'
import { Stats } from '@/components/shop-owner/transection/stats'
import { TransectionTable } from '@/components/shop-owner/transection/transection-table'
import {
  // Plus
} from 'lucide-react'
// import Link from 'next/link'

export default function ShopTransactions() {


  return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Transactions</h1>
            <p className="text-gray-600">View and manage customer transactions</p>
          </div>
          {/* <Link href="/shop/transactions/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Transaction
            </Button>
          </Link> */}
        </div>

        {/* Summary Cards */}
        <Stats />

        {/* Filters */}
        {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Card number, customer, or product..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
                />
              </div>
              <div>
                <Label htmlFor="date-filter">Date Range</Label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last 7 Days</SelectItem>
                    <SelectItem value="month">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={handleFilter} disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Filtering...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Apply Filters
                    </>
                  )}
                </Button>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('')
                  setDateFilter('all')
                  setFilteredTransactions(demoTransactions)
                }}
              >
                Clear Filters
              </Button>
              {filteredTransactions.length > 0 && (
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Transactions
                </Button>
              )}
            </div>
          </CardContent>
        </Card> */}

        {/* Transaction History Table */}
        {/* <Card>
          <CardHeader>
            <CardTitle>Transaction History ({filteredTransactions.length} records)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Card/Customer</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Points Used</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                        <span className="text-sm">{formatDate(transaction.createdAt)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-2 text-blue-500" />
                          <span className="font-medium">{transaction.cardNumber}</span>
                        </div>
                        <span className="text-sm text-gray-600">{transaction.customerName}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{transaction.productName}</span>
                    </TableCell>
                    <TableCell>
                      <span className="font-bold text-green-600">₹{transaction.productPrice.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      {transaction.pointsUsed > 0 ? (
                        <span className="font-medium text-purple-600">-{transaction.pointsUsed} pts</span>
                      ) : (
                        <span className="text-gray-400">No points</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="default" className="bg-green-500 hover:bg-green-600">
                        Completed
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredTransactions.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No transactions found</p>
              </div>
            )}
          </CardContent>
        </Card> */}
        <TransectionTable />
      </div>
  )
}
