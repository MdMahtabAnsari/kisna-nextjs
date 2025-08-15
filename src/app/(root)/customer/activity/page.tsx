'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { format } from 'date-fns';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Activity,
  Search,
  Filter,
  Download,
  RefreshCw,
  User,
  CreditCard,
  ShoppingCart,
  Settings,
  Shield,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Calendar
} from 'lucide-react';

interface ActivityLog {
  id: string;
  action: string;
  description: string;
  category: 'security' | 'transaction' | 'account' | 'system';
  status: 'success' | 'warning' | 'error' | 'info';
  timestamp: Date;
  ipAddress?: string;
  device?: string;
  location?: string;
  metadata?: Record<string, any>;
}

export default function CustomerActivityPage() {
  const { data: session } = useSession();
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  useEffect(() => {
    loadActivityLog();
  }, []);

  const loadActivityLog = async () => {
    setIsLoading(true);
    try {
      // Simulate API call with demo data
      const demoActivities: ActivityLog[] = [
        {
          id: '1',
          action: 'Login',
          description: 'Successful login to customer portal',
          category: 'security',
          status: 'success',
          timestamp: new Date(2024, 0, 15, 9, 30),
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows',
          location: 'Mumbai, Maharashtra'
        },
        {
          id: '2',
          action: 'Card Transaction',
          description: 'Purchase at Kisna Jewellers - Main Store',
          category: 'transaction',
          status: 'success',
          timestamp: new Date(2024, 0, 15, 14, 45),
          metadata: { amount: 25000, merchant: 'Kisna Jewellers - Main Store' }
        },
        {
          id: '3',
          action: 'Profile Update',
          description: 'Updated phone number',
          category: 'account',
          status: 'success',
          timestamp: new Date(2024, 0, 14, 16, 20),
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows'
        },
        {
          id: '4',
          action: 'Password Change',
          description: 'Password changed successfully',
          category: 'security',
          status: 'success',
          timestamp: new Date(2024, 0, 13, 11, 15),
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows'
        },
        {
          id: '5',
          action: 'Card Recharge',
          description: 'Added ₹5,000 to card balance',
          category: 'transaction',
          status: 'success',
          timestamp: new Date(2024, 0, 12, 10, 30),
          metadata: { amount: 5000, method: 'UPI' }
        },
        {
          id: '6',
          action: 'Failed Login',
          description: 'Login attempt with incorrect password',
          category: 'security',
          status: 'warning',
          timestamp: new Date(2024, 0, 11, 8, 45),
          ipAddress: '203.192.12.75',
          device: 'Unknown Device'
        },
        {
          id: '7',
          action: 'Settings Update',
          description: 'Email notification preferences updated',
          category: 'account',
          status: 'success',
          timestamp: new Date(2024, 0, 10, 15, 30),
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows'
        },
        {
          id: '8',
          action: 'PDF Download',
          description: 'Downloaded card PDF',
          category: 'system',
          status: 'info',
          timestamp: new Date(2024, 0, 9, 12, 15),
          ipAddress: '192.168.1.100',
          device: 'Chrome on Windows'
        }
      ];

      // Sort by timestamp (newest first)
      demoActivities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
      setActivities(demoActivities);
    } catch (error) {
      console.error('Failed to load activity log:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || activity.status === statusFilter;
    
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const now = new Date();
      const activityDate = activity.timestamp;
      
      switch (dateFilter) {
        case 'today':
          matchesDate = activityDate.toDateString() === now.toDateString();
          break;
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          matchesDate = activityDate >= weekAgo;
          break;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          matchesDate = activityDate >= monthAgo;
          break;
      }
    }
    
    return matchesSearch && matchesCategory && matchesStatus && matchesDate;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'info':
        return <Clock className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security':
        return <Shield className="w-4 h-4" />;
      case 'transaction':
        return <CreditCard className="w-4 h-4" />;
      case 'account':
        return <User className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'error':
        return 'bg-red-100 text-red-800 hover:bg-red-200';
      case 'info':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const getCategoryBadgeColor = (category: string) => {
    switch (category) {
      case 'security':
        return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
      case 'transaction':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      case 'account':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'system':
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const exportActivityLog = () => {
    try {
      const csvContent = [
        ['Timestamp', 'Action', 'Description', 'Category', 'Status', 'IP Address', 'Device', 'Location'],
        ...filteredActivities.map(activity => [
          format(activity.timestamp, 'yyyy-MM-dd HH:mm:ss'),
          activity.action,
          activity.description,
          activity.category,
          activity.status,
          activity.ipAddress || 'N/A',
          activity.device || 'N/A',
          activity.location || 'N/A'
        ])
      ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `activity-log-${format(new Date(), 'yyyy-MM-dd')}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export activity log:', error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Activity Log</h1>
            <p className="text-muted-foreground">
              Monitor all activities and changes to your account
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={loadActivityLog}
              disabled={isLoading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={exportActivityLog}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search activities..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="transaction">Transaction</SelectItem>
                    <SelectItem value="account">Account</SelectItem>
                    <SelectItem value="system">System</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="success">Success</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="error">Error</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Time Period</label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last 7 Days</SelectItem>
                    <SelectItem value="month">Last 30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Recent Activity
            </CardTitle>
            <CardDescription>
              Showing {filteredActivities.length} of {activities.length} activities
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded animate-pulse" />
                      <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredActivities.length === 0 ? (
              <div className="text-center py-8">
                <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No activities found</h3>
                <p className="text-gray-500">
                  {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all' || dateFilter !== 'all'
                    ? 'Try adjusting your filters to see more activities.'
                    : 'No activities have been recorded yet.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      {getCategoryIcon(activity.category)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">
                          {activity.action}
                        </h4>
                        <div className="flex items-center gap-2 ml-2">
                          {getStatusIcon(activity.status)}
                          <span className="text-xs text-gray-500">
                            {format(activity.timestamp, 'MMM dd, HH:mm')}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2">
                        {activity.description}
                      </p>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getCategoryBadgeColor(activity.category)}>
                          {activity.category}
                        </Badge>
                        <Badge className={getStatusBadgeColor(activity.status)}>
                          {activity.status}
                        </Badge>
                      </div>
                      
                      {(activity.ipAddress || activity.device || activity.location) && (
                        <div className="text-xs text-gray-500 space-y-1">
                          {activity.ipAddress && (
                            <div>IP: {activity.ipAddress}</div>
                          )}
                          {activity.device && (
                            <div>Device: {activity.device}</div>
                          )}
                          {activity.location && (
                            <div>Location: {activity.location}</div>
                          )}
                        </div>
                      )}
                      
                      {activity.metadata && (
                        <div className="mt-2 text-xs text-gray-500">
                          {Object.entries(activity.metadata).map(([key, value]) => (
                            <div key={key}>
                              {key}: {typeof value === 'number' && key === 'amount' ? `₹${value.toLocaleString()}` : String(value)}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
