'use client'

import { useSession } from 'next-auth/react'
// import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Calendar, Download, FileText, BarChart3, TrendingUp, IndianRupee, ShoppingCart } from 'lucide-react'

interface DailyReport {
  date: string
  totalRevenue: number
  totalTransactions: number
  uniqueCustomers: number
  avgTransactionValue: number
  topShop: string
  topProduct: string
}

export default function DateWiseReportsPage() {
  const { data: session, status } = useSession()
  // const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [reports, setReports] = useState<DailyReport[]>([])
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reportType, setReportType] = useState('daily')

  useEffect(() => {
    // Set default dates (last 7 days)
    const today = new Date()
    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    
    setEndDate(today.toISOString().split('T')[0])
    setStartDate(lastWeek.toISOString().split('T')[0])
  }, [])

  const generateReport = async () => {
    if (!startDate || !endDate) {
      toast.error('Please select both start and end dates')
      return
    }

    if (new Date(startDate) > new Date(endDate)) {
      toast.error('Start date cannot be after end date')
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Demo report data
      const demoReports: DailyReport[] = [
        {
          date: '2024-08-02',
          totalRevenue: 45230.50,
          totalTransactions: 156,
          uniqueCustomers: 89,
          avgTransactionValue: 290.07,
          topShop: 'Gupta Clothing',
          topProduct: 'T-Shirt'
        },
        {
          date: '2024-08-01',
          totalRevenue: 38750.25,
          totalTransactions: 142,
          uniqueCustomers: 78,
          avgTransactionValue: 272.89,
          topShop: 'Modi Electronics',
          topProduct: 'Mobile Charger'
        },
        {
          date: '2024-07-31',
          totalRevenue: 41200.75,
          totalTransactions: 165,
          uniqueCustomers: 95,
          avgTransactionValue: 249.70,
          topShop: 'Sharma General Store',
          topProduct: 'Rice 5kg'
        },
        {
          date: '2024-07-30',
          totalRevenue: 35600.00,
          totalTransactions: 128,
          uniqueCustomers: 72,
          avgTransactionValue: 278.13,
          topShop: 'Agarwal Sweets',
          topProduct: 'Mithai Box'
        },
        {
          date: '2024-07-29',
          totalRevenue: 42100.50,
          totalTransactions: 189,
          uniqueCustomers: 102,
          avgTransactionValue: 222.75,
          topShop: 'Verma Medical Store',
          topProduct: 'Medicine Kit'
        },
        {
          date: '2024-07-28',
          totalRevenue: 39850.25,
          totalTransactions: 147,
          uniqueCustomers: 85,
          avgTransactionValue: 271.09,
          topShop: 'Kumar Grocery',
          topProduct: 'Vegetables'
        },
        {
          date: '2024-07-27',
          totalRevenue: 44200.75,
          totalTransactions: 173,
          uniqueCustomers: 91,
          avgTransactionValue: 255.49,
          topShop: 'Gupta Clothing',
          topProduct: 'Jeans'
        }
      ]

      // Filter reports based on date range
      const filteredReports = demoReports.filter(report => {
        const reportDate = new Date(report.date)
        const start = new Date(startDate)
        const end = new Date(endDate)
        return reportDate >= start && reportDate <= end
      })

      setReports(filteredReports.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()))
      toast.success(`Generated ${filteredReports.length} reports`)
    } catch (error) {
      toast.error('Failed to generate reports')
    } finally {
      setIsLoading(false)
    }
  }

  const handleExport = (format: 'csv' | 'pdf') => {
    toast.success(`Exporting reports as ${format.toUpperCase()}... (Demo)`)
  }

  const getTotalStats = () => {
    return {
      totalRevenue: reports.reduce((sum, r) => sum + r.totalRevenue, 0),
      totalTransactions: reports.reduce((sum, r) => sum + r.totalTransactions, 0),
      avgRevenue: reports.length > 0 ? reports.reduce((sum, r) => sum + r.totalRevenue, 0) / reports.length : 0,
      avgTransactions: reports.length > 0 ? reports.reduce((sum, r) => sum + r.totalTransactions, 0) / reports.length : 0
    }
  }

  const totalStats = getTotalStats()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Date-wise Reports</h1>
              <p className="text-sm text-gray-600">Generate custom reports for any date range</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/billing')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Billing
              </Button>
            </div>
          </div>
        </div>
      </header> */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Report Configuration */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              Report Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div>
                <Label>Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily Summary</SelectItem>
                    <SelectItem value="weekly">Weekly Summary</SelectItem>
                    <SelectItem value="monthly">Monthly Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={generateReport}
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? 'Generating...' : 'Generate Report'}
                </Button>
              </div>
              {reports.length > 0 && (
                <div className="flex items-end space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => handleExport('csv')}
                    size="sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    CSV
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleExport('pdf')}
                    size="sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    PDF
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        {reports.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <IndianRupee className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">₹{totalStats.totalRevenue.toLocaleString()}</p>
                    <p className="text-xs text-green-600">Period Total</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <ShoppingCart className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Transactions</p>
                    <p className="text-2xl font-bold text-gray-900">{totalStats.totalTransactions}</p>
                    <p className="text-xs text-blue-600">Period Total</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <BarChart3 className="h-8 w-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Daily Avg Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">₹{totalStats.avgRevenue.toFixed(0)}</p>
                    <p className="text-xs text-purple-600">Average per day</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Daily Avg Transactions</p>
                    <p className="text-2xl font-bold text-gray-900">{totalStats.avgTransactions.toFixed(0)}</p>
                    <p className="text-xs text-orange-600">Average per day</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Reports Table */}
        {reports.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Daily Reports ({reports.length} days)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Transactions</TableHead>
                      <TableHead>Customers</TableHead>
                      <TableHead>Avg Transaction</TableHead>
                      <TableHead>Top Shop</TableHead>
                      <TableHead>Top Product</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report) => (
                      <TableRow key={report.date}>
                        <TableCell className="font-medium">
                          {new Date(report.date).toLocaleDateString('en-IN', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </TableCell>
                        <TableCell className="font-medium text-green-600">
                          ₹{report.totalRevenue.toLocaleString()}
                        </TableCell>
                        <TableCell className="font-medium">
                          {report.totalTransactions}
                        </TableCell>
                        <TableCell className="font-medium">
                          {report.uniqueCustomers}
                        </TableCell>
                        <TableCell className="font-medium">
                          ₹{report.avgTransactionValue.toFixed(0)}
                        </TableCell>
                        <TableCell className="text-sm">
                          {report.topShop}
                        </TableCell>
                        <TableCell className="text-sm">
                          {report.topProduct}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Reports Generated</h3>
              <p className="text-gray-600 mb-4">
                Select a date range and click &quot;Generate Report&quot; to view detailed analytics
              </p>
              <div className="flex justify-center space-x-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    const today = new Date()
                    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
                    setStartDate(lastWeek.toISOString().split('T')[0])
                    setEndDate(today.toISOString().split('T')[0])
                  }}
                >
                  Last 7 Days
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const today = new Date()
                    const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
                    setStartDate(lastMonth.toISOString().split('T')[0])
                    setEndDate(today.toISOString().split('T')[0])
                  }}
                >
                  Last 30 Days
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
