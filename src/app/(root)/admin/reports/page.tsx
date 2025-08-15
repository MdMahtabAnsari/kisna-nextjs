'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { 
  FileText, 
  Download, 
  BarChart3, 
  TrendingUp, 
  Calendar,
  Users,
  CreditCard,
  ShoppingBag,
  DollarSign,
  Activity,
  Filter,
  Search
} from 'lucide-react'
import { addDays, format, subDays } from 'date-fns'

interface ReportMetric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ReactNode
}

interface ReportTemplate {
  id: string
  name: string
  description: string
  category: string
  icon: React.ReactNode
}

export default function ReportsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedReport, setSelectedReport] = useState('')
  const [dateRange, setDateRange] = useState({
    from: subDays(new Date(), 30),
    to: new Date()
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const reportTemplates: ReportTemplate[] = [
    {
      id: 'daily-summary',
      name: 'Daily Summary Report',
      description: 'Complete overview of daily transactions, recharges, and activities',
      category: 'Daily',
      icon: <Calendar className="h-5 w-5" />
    },
    {
      id: 'weekly-analysis',
      name: 'Weekly Analysis',
      description: 'Week-over-week performance analysis with trends',
      category: 'Weekly',
      icon: <TrendingUp className="h-5 w-5" />
    },
    {
      id: 'monthly-dashboard',
      name: 'Monthly Dashboard',
      description: 'Comprehensive monthly business metrics and KPIs',
      category: 'Monthly',
      icon: <BarChart3 className="h-5 w-5" />
    },
    {
      id: 'user-activity',
      name: 'User Activity Report',
      description: 'User engagement, registration, and activity patterns',
      category: 'Users',
      icon: <Users className="h-5 w-5" />
    },
    {
      id: 'card-usage',
      name: 'Card Usage Analytics',
      description: 'Card transaction patterns, frequency, and utilization',
      category: 'Cards',
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      id: 'shop-performance',
      name: 'Shop Performance Report',
      description: 'Individual and comparative shop performance metrics',
      category: 'Shops',
      icon: <ShoppingBag className="h-5 w-5" />
    },
    {
      id: 'revenue-analysis',
      name: 'Revenue Analysis',
      description: 'Revenue trends, profit margins, and financial insights',
      category: 'Financial',
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      id: 'transaction-details',
      name: 'Transaction Details',
      description: 'Detailed transaction logs with filters and search',
      category: 'Transactions',
      icon: <Activity className="h-5 w-5" />
    }
  ]

  const quickMetrics: ReportMetric[] = [
    {
      label: 'Today\'s Revenue',
      value: '₹45,230',
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="h-4 w-4" />
    },
    {
      label: 'Active Cards',
      value: '1,247',
      change: '+8.2%',
      trend: 'up',
      icon: <CreditCard className="h-4 w-4" />
    },
    {
      label: 'Transactions',
      value: '892',
      change: '+15.3%',
      trend: 'up',
      icon: <Activity className="h-4 w-4" />
    },
    {
      label: 'Recharges',
      value: '156',
      change: '-2.1%',
      trend: 'down',
      icon: <TrendingUp className="h-4 w-4" />
    }
  ]

  const generateReport = async () => {
    if (!selectedReport) {
      toast.error('Please select a report type')
      return
    }

    setIsGenerating(true)
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const reportName = reportTemplates.find(r => r.id === selectedReport)?.name || 'Report'
      toast.success(`${reportName} generated successfully!`)
      
      // In a real implementation, this would trigger a download
      setTimeout(() => {
        toast.info('Report downloaded to Downloads folder (Demo)')
      }, 1000)
    } catch (error) {
      toast.error('Failed to generate report')
    } finally {
      setIsGenerating(false)
    }
  }

  const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingUp className="h-4 w-4 text-red-500 rotate-180" />
      default:
        return <TrendingUp className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
              <p className="text-sm text-gray-600">Generate comprehensive business reports and insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => router.push('/admin/billing/reports')}
              >
                <FileText className="h-4 w-4 mr-2" />
                Billing Reports
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Quick Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickMetrics.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {metric.icon}
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm text-gray-600">{metric.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center">
                  {getTrendIcon(metric.trend)}
                  <span className={`text-sm ml-1 ${
                    metric.trend === 'up' ? 'text-green-600' : 
                    metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {metric.change} from yesterday
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Report Generator */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Generate Custom Report
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Report Type Selection */}
                <div>
                  <Label htmlFor="report-type">Report Type</Label>
                  <Select value={selectedReport} onValueChange={setSelectedReport}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a report type" />
                    </SelectTrigger>
                    <SelectContent>
                      {reportTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          <div className="flex items-center">
                            {template.icon}
                            <span className="ml-2">{template.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {selectedReport && (
                    <p className="text-sm text-gray-600 mt-2">
                      {reportTemplates.find(r => r.id === selectedReport)?.description}
                    </p>
                  )}
                </div>

                {/* Date Range */}
                <div>
                  <Label>Date Range</Label>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <div>
                      <Label htmlFor="from-date" className="text-sm">From</Label>
                      <Input
                        id="from-date"
                        type="date"
                        value={format(dateRange.from, 'yyyy-MM-dd')}
                        onChange={(e) => setDateRange(prev => ({
                          ...prev,
                          from: new Date(e.target.value)
                        }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="to-date" className="text-sm">To</Label>
                      <Input
                        id="to-date"
                        type="date"
                        value={format(dateRange.to, 'yyyy-MM-dd')}
                        onChange={(e) => setDateRange(prev => ({
                          ...prev,
                          to: new Date(e.target.value)
                        }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Date Presets */}
                <div>
                  <Label className="text-sm">Quick Presets</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[
                      { label: 'Today', days: 0 },
                      { label: 'Last 7 Days', days: 7 },
                      { label: 'Last 30 Days', days: 30 },
                      { label: 'Last 90 Days', days: 90 }
                    ].map((preset) => (
                      <Button
                        key={preset.label}
                        variant="outline"
                        size="sm"
                        onClick={() => setDateRange({
                          from: preset.days === 0 ? new Date() : subDays(new Date(), preset.days),
                          to: new Date()
                        })}
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={generateReport}
                  disabled={isGenerating || !selectedReport}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      Generate & Download Report
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Report Templates */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Report Templates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {reportTemplates.map((template) => (
                    <div
                      key={template.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedReport === template.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedReport(template.id)}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-1">
                          {template.icon}
                        </div>
                        <div className="ml-3">
                          <h4 className="text-sm font-medium text-gray-900">
                            {template.name}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {template.description}
                          </p>
                          <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded mt-2">
                            {template.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Reports */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recent Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {
                  name: 'Monthly Dashboard - July 2024',
                  type: 'Monthly Report',
                  generated: '2024-08-01',
                  size: '2.4 MB'
                },
                {
                  name: 'Weekly Analysis - Week 30',
                  type: 'Weekly Report',
                  generated: '2024-07-28',
                  size: '1.8 MB'
                },
                {
                  name: 'Card Usage Analytics - Q2 2024',
                  type: 'Quarterly Report',
                  generated: '2024-07-15',
                  size: '3.2 MB'
                },
                {
                  name: 'Shop Performance - June 2024',
                  type: 'Shop Report',
                  generated: '2024-07-01',
                  size: '1.5 MB'
                }
              ].map((report, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{report.name}</p>
                      <p className="text-sm text-gray-500">{report.type} • {report.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">{report.generated}</span>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
