'use client'
import { Stats } from '@/components/shop-owner/recharge/stats'
import { RechargeTable } from '@/components/shop-owner/recharge/recharge-table'


export default function RechargeHistory() {
  // Demo recharge history data



  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Recharge History</h1>
        <p className="text-gray-600">View and manage card recharge transactions</p>
      </div>

      {/* Summary Cards */}
      <Stats />

      {/* Filters */}
      {/* <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter Recharges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  placeholder="Card number or customer name..."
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
                  setFilteredRecharges(demoRecharges)
                }}
              >
                Clear Filters
              </Button>
              {filteredRecharges.length > 0 && (
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export History
                </Button>
              )}
            </div>
          </CardContent>
        </Card> */}

      {/* Recharge History Table */}
      <RechargeTable />
    </div>
  )
}
