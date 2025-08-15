'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Gift,
  Star,
  Award,
  TrendingUp,
  Clock,
  CheckCircle,
  Zap,
  Trophy,
  Target,
  Calendar,
  ArrowRight,
  Sparkles,
  Crown,
  Diamond,
  Heart,
  ShoppingBag,
  RefreshCw
} from 'lucide-react';

interface RewardTier {
  id: string;
  name: string;
  icon: React.ReactNode;
  minPoints: number;
  maxPoints?: number;
  benefits: string[];
  color: string;
  gradient: string;
}

interface Reward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  category: 'discount' | 'cashback' | 'gift' | 'experience';
  value: string;
  validUntil: Date;
  termsAndConditions: string[];
  isAvailable: boolean;
  isRedeemed?: boolean;
  redeemedAt?: Date;
}

interface RewardTransaction {
  id: string;
  type: 'earned' | 'redeemed' | 'expired';
  points: number;
  description: string;
  timestamp: Date;
  transactionId?: string;
  rewardId?: string;
}

interface UserRewardStats {
  totalPoints: number;
  availablePoints: number;
  lifetimePointsEarned: number;
  lifetimePointsRedeemed: number;
  currentTier: string;
  nextTier?: string;
  pointsToNextTier: number;
  tierProgress: number;
  rewardsRedeemed: number;
}

export default function CustomerRewardsPage() {
  const { data: session } = useSession();
  const [rewardStats, setRewardStats] = useState<UserRewardStats>({
    totalPoints: 0,
    availablePoints: 0,
    lifetimePointsEarned: 0,
    lifetimePointsRedeemed: 0,
    currentTier: 'Bronze',
    nextTier: 'Silver',
    pointsToNextTier: 0,
    tierProgress: 0,
    rewardsRedeemed: 0
  });
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [rewardTransactions, setRewardTransactions] = useState<RewardTransaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const rewardTiers: RewardTier[] = [
    {
      id: 'bronze',
      name: 'Bronze',
      icon: <Award className="w-6 h-6" />,
      minPoints: 0,
      maxPoints: 999,
      benefits: ['1 point per ₹100 spent', 'Basic customer support', 'Birthday discount'],
      color: 'text-amber-600',
      gradient: 'from-amber-400 to-amber-600'
    },
    {
      id: 'silver',
      name: 'Silver',
      icon: <Star className="w-6 h-6" />,
      minPoints: 1000,
      maxPoints: 4999,
      benefits: ['1.5 points per ₹100 spent', 'Priority customer support', 'Quarterly bonus points', 'Exclusive Silver offers'],
      color: 'text-gray-600',
      gradient: 'from-gray-400 to-gray-600'
    },
    {
      id: 'gold',
      name: 'Gold',
      icon: <Crown className="w-6 h-6" />,
      minPoints: 5000,
      maxPoints: 14999,
      benefits: ['2 points per ₹100 spent', 'Premium customer support', 'Monthly bonus points', 'Gold member exclusive events', 'Free jewelry cleaning'],
      color: 'text-yellow-600',
      gradient: 'from-yellow-400 to-yellow-600'
    },
    {
      id: 'platinum',
      name: 'Platinum',
      icon: <Diamond className="w-6 h-6" />,
      minPoints: 15000,
      benefits: ['3 points per ₹100 spent', 'Dedicated account manager', 'VIP events access', 'Complimentary jewelry insurance', 'Priority repair services'],
      color: 'text-purple-600',
      gradient: 'from-purple-400 to-purple-600'
    }
  ];

  useEffect(() => {
    loadRewardData();
  }, []);

  const loadRewardData = async () => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API calls
      // const [statsResponse, rewardsResponse, transactionsResponse] = await Promise.all([
      //   fetch('/api/customer/rewards/stats', {
      //     headers: { 'Authorization': `Bearer ${session?.accessToken}` }
      //   }),
      //   fetch('/api/customer/rewards/available', {
      //     headers: { 'Authorization': `Bearer ${session?.accessToken}` }
      //   }),
      //   fetch('/api/customer/rewards/history', {
      //     headers: { 'Authorization': `Bearer ${session?.accessToken}` }
      //   })
      // ]);
      // 
      // const stats = await statsResponse.json();
      // const rewards = await rewardsResponse.json();
      // const transactions = await transactionsResponse.json();
      // 
      // setRewardStats(stats);
      // setRewards(rewards);
      // setRewardTransactions(transactions);

      // Demo data - will be replaced with API calls above
      const demoStats: UserRewardStats = {
        totalPoints: 2750,
        availablePoints: 2150,
        lifetimePointsEarned: 8950,
        lifetimePointsRedeemed: 6200,
        currentTier: 'Silver',
        nextTier: 'Gold',
        pointsToNextTier: 2250,
        tierProgress: 55,
        rewardsRedeemed: 12
      };

      const demoRewards: Reward[] = [
        {
          id: 'REWARD-001',
          title: '10% Discount on Next Purchase',
          description: 'Get 10% off on your next jewelry purchase of ₹5,000 or more',
          pointsCost: 500,
          category: 'discount',
          value: '10% OFF',
          validUntil: new Date(2024, 2, 31),
          termsAndConditions: [
            'Valid on purchases of ₹5,000 or more',
            'Cannot be combined with other offers',
            'Valid for 30 days from redemption'
          ],
          isAvailable: true
        },
        {
          id: 'REWARD-002',
          title: 'Free Jewelry Cleaning Service',
          description: 'Professional cleaning service for your jewelry collection',
          pointsCost: 300,
          category: 'experience',
          value: 'FREE SERVICE',
          validUntil: new Date(2024, 3, 30),
          termsAndConditions: [
            'Valid for up to 5 pieces of jewelry',
            'Appointment required',
            'Valid at participating stores only'
          ],
          isAvailable: true
        },
        {
          id: 'REWARD-003',
          title: 'Cashback ₹1,000',
          description: 'Get ₹1,000 cashback to your card balance',
          pointsCost: 1000,
          category: 'cashback',
          value: '₹1,000',
          validUntil: new Date(2024, 4, 15),
          termsAndConditions: [
            'Cashback will be credited within 24 hours',
            'Can be used for purchases at any partner store'
          ],
          isAvailable: true
        },
        {
          id: 'REWARD-004',
          title: 'Premium Gift Box',
          description: 'Beautiful premium gift box with jewelry care kit',
          pointsCost: 750,
          category: 'gift',
          value: 'PREMIUM GIFT',
          validUntil: new Date(2024, 5, 30),
          termsAndConditions: [
            'Subject to availability',
            'Delivery within 7 business days',
            'Cannot be exchanged for cash'
          ],
          isAvailable: true
        },
        {
          id: 'REWARD-005',
          title: 'VIP Shopping Experience',
          description: 'Exclusive one-on-one shopping session with jewelry expert',
          pointsCost: 2000,
          category: 'experience',
          value: 'VIP EXPERIENCE',
          validUntil: new Date(2024, 6, 31),
          termsAndConditions: [
            'Appointment required',
            'Available at flagship stores only',
            'Includes complimentary refreshments'
          ],
          isAvailable: false // Not enough points
        }
      ];

      const demoTransactions: RewardTransaction[] = [
        {
          id: 'RT-001',
          type: 'earned',
          points: 125,
          description: 'Points earned from purchase at Golden Jewellers',
          timestamp: new Date(2024, 0, 15),
          transactionId: 'TXN-001'
        },
        {
          id: 'RT-002',
          type: 'redeemed',
          points: -500,
          description: 'Redeemed 10% discount coupon',
          timestamp: new Date(2024, 0, 10),
          rewardId: 'REWARD-001'
        },
        {
          id: 'RT-003',
          type: 'earned',
          points: 92,
          description: 'Points earned from purchase at Silver Palace',
          timestamp: new Date(2024, 0, 8),
          transactionId: 'TXN-002'
        },
        {
          id: 'RT-004',
          type: 'earned',
          points: 210,
          description: 'Points earned from purchase at Golden Jewellers',
          timestamp: new Date(2024, 0, 5),
          transactionId: 'TXN-003'
        }
      ];

      setRewardStats(demoStats);
      setRewards(demoRewards);
      setRewardTransactions(demoTransactions);
    } catch (error) {
      console.error('Failed to load reward data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentTier = () => {
    return rewardTiers.find(tier => tier.name.toLowerCase() === rewardStats.currentTier.toLowerCase()) || rewardTiers[0];
  };

  const getNextTier = () => {
    const currentTierIndex = rewardTiers.findIndex(tier => tier.name.toLowerCase() === rewardStats.currentTier.toLowerCase());
    return currentTierIndex < rewardTiers.length - 1 ? rewardTiers[currentTierIndex + 1] : null;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'discount':
        return <Gift className="w-4 h-4" />;
      case 'cashback':
        return <RefreshCw className="w-4 h-4" />;
      case 'gift':
        return <ShoppingBag className="w-4 h-4" />;
      case 'experience':
        return <Sparkles className="w-4 h-4" />;
      default:
        return <Gift className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'discount':
        return 'bg-green-100 text-green-800';
      case 'cashback':
        return 'bg-blue-100 text-blue-800';
      case 'gift':
        return 'bg-purple-100 text-purple-800';
      case 'experience':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards.filter(reward => reward.category === selectedCategory);

  const redeemReward = async (rewardId: string) => {
    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/customer/rewards/redeem', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${session?.accessToken}`
      //   },
      //   body: JSON.stringify({ rewardId })
      // });
      // 
      // if (!response.ok) {
      //   throw new Error('Failed to redeem reward');
      // }
      // 
      // const data = await response.json();
      // // Update local state with new points balance
      // setRewardStats(prev => ({
      //   ...prev,
      //   availablePoints: data.newPointsBalance
      // }));
      // 
      // // Show success message
      // toast.success('Reward redeemed successfully!');
      // 
      // // Reload reward data
      // loadRewardData();
      
      console.log('Redeeming reward:', rewardId);
      // Simulate API call for now
      toast.success('Reward redeemed successfully! (Demo mode)');
    } catch (error) {
      console.error('Failed to redeem reward:', error);
      // TODO: Show proper error message to user
      toast.error('Failed to redeem reward. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Rewards Program</h1>
            <p className="text-muted-foreground">
              Earn points and redeem amazing rewards with every purchase
            </p>
          </div>
          <Button variant="outline" onClick={loadRewardData}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Points</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rewardStats.availablePoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Total earned: {rewardStats.lifetimePointsEarned.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Tier</CardTitle>
              <Trophy className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rewardStats.currentTier}</div>
              <p className="text-xs text-muted-foreground">
                {rewardStats.pointsToNextTier > 0 
                  ? `${rewardStats.pointsToNextTier} points to ${rewardStats.nextTier}`
                  : 'Highest tier achieved!'
                }
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Points Redeemed</CardTitle>
              <Gift className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rewardStats.lifetimePointsRedeemed.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {rewardStats.rewardsRedeemed} rewards claimed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tier Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{rewardStats.tierProgress}%</div>
              <div className="mt-2">
                <Progress value={rewardStats.tierProgress} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Tier Card */}
        <Card className="relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-r ${getCurrentTier().gradient} opacity-10`} />
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-full bg-white ${getCurrentTier().color}`}>
                  {getCurrentTier().icon}
                </div>
                <div>
                  <CardTitle className="text-xl">{getCurrentTier().name} Member</CardTitle>
                  <CardDescription>
                    You have {rewardStats.availablePoints} points available
                  </CardDescription>
                </div>
              </div>
              {getNextTier() && (
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Next tier:</p>
                  <p className="font-semibold">{getNextTier()?.name}</p>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Your Benefits</h4>
                <ul className="space-y-1">
                  {getCurrentTier().benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              {getNextTier() && (
                <div>
                  <h4 className="font-semibold mb-2">Unlock at {getNextTier()?.name}</h4>
                  <ul className="space-y-1">
                    {getNextTier()?.benefits.slice(0, 3).map((benefit, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Target className="w-4 h-4" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress to {getNextTier()?.name}</span>
                      <span>{rewardStats.tierProgress}%</span>
                    </div>
                    <Progress value={rewardStats.tierProgress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">
                      {rewardStats.pointsToNextTier} more points needed
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Rewards and History */}
        <Tabs defaultValue="rewards" className="space-y-4">
          <TabsList>
            <TabsTrigger value="rewards">Available Rewards</TabsTrigger>
            <TabsTrigger value="history">Points History</TabsTrigger>
          </TabsList>

          <TabsContent value="rewards" className="space-y-4">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All Rewards
              </Button>
              <Button
                variant={selectedCategory === 'discount' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('discount')}
              >
                <Gift className="w-4 h-4 mr-1" />
                Discounts
              </Button>
              <Button
                variant={selectedCategory === 'cashback' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('cashback')}
              >
                <RefreshCw className="w-4 h-4 mr-1" />
                Cashback
              </Button>
              <Button
                variant={selectedCategory === 'gift' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('gift')}
              >
                <ShoppingBag className="w-4 h-4 mr-1" />
                Gifts
              </Button>
              <Button
                variant={selectedCategory === 'experience' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('experience')}
              >
                <Sparkles className="w-4 h-4 mr-1" />
                Experiences
              </Button>
            </div>

            {/* Rewards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRewards.map((reward) => (
                <Card key={reward.id} className={`relative ${!reward.isAvailable ? 'opacity-60' : ''}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {getCategoryIcon(reward.category)}
                        <Badge className={getCategoryColor(reward.category)}>
                          {reward.category}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{reward.pointsCost} points</p>
                        <p className="text-xs text-muted-foreground">
                          Valid until {format(reward.validUntil, 'MMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{reward.title}</CardTitle>
                    <CardDescription>{reward.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{reward.value}</div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        <p className="font-medium mb-1">Terms & Conditions:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {reward.termsAndConditions.map((term, index) => (
                            <li key={index}>{term}</li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        className="w-full"
                        disabled={!reward.isAvailable || rewardStats.availablePoints < reward.pointsCost}
                        onClick={() => redeemReward(reward.id)}
                      >
                        {rewardStats.availablePoints < reward.pointsCost 
                          ? `Need ${reward.pointsCost - rewardStats.availablePoints} more points`
                          : 'Redeem Reward'
                        }
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Points Transaction History</CardTitle>
                <CardDescription>
                  Track all your points earnings and redemptions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rewardTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full ${
                          transaction.type === 'earned' 
                            ? 'bg-green-100 text-green-600'
                            : transaction.type === 'redeemed'
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-red-100 text-red-600'
                        }`}>
                          {transaction.type === 'earned' ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : transaction.type === 'redeemed' ? (
                            <Gift className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(transaction.timestamp, 'MMM dd, yyyy • HH:mm')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.points > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.points > 0 ? '+' : ''}{transaction.points} points
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {transaction.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
