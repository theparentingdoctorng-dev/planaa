import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { ChartBar as BarChart3, Users, DollarSign, Calendar, TrendingUp, Eye, Heart, Share2, Download, Settings, Bell, ChevronRight, Award } from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
  trend: 'up' | 'down';
}

const stats: StatCard[] = [
  {
    title: 'Total Events',
    value: '24',
    change: '+12%',
    icon: Calendar,
    color: '#1E40AF',
    trend: 'up'
  },
  {
    title: 'Total Attendees',
    value: '3,420',
    change: '+23%',
    icon: Users,
    color: '#059669',
    trend: 'up'
  },
  {
    title: 'Revenue',
    value: '$12,450',
    change: '+18%',
    icon: DollarSign,
    color: '#7C3AED',
    trend: 'up'
  },
  {
    title: 'Engagement',
    value: '89%',
    change: '+5%',
    icon: Heart,
    color: '#EF4444',
    trend: 'up'
  }
];

interface RecentEvent {
  id: string;
  title: string;
  date: string;
  attendees: number;
  revenue: string;
  status: 'upcoming' | 'live' | 'completed';
}

const recentEvents: RecentEvent[] = [
  {
    id: '1',
    title: 'Tech Innovation Summit 2024',
    date: 'Jan 25, 2024',
    attendees: 1250,
    revenue: '$4,200',
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'Digital Marketing Masterclass',
    date: 'Jan 20, 2024',
    attendees: 890,
    revenue: '$2,890',
    status: 'completed'
  },
  {
    id: '3',
    title: 'AI Workshop Series',
    date: 'Jan 18, 2024',
    attendees: 456,
    revenue: '$1,820',
    status: 'completed'
  }
];

const quickActions = [
  { title: 'Create Event', icon: Calendar, color: '#1E40AF' },
  { title: 'View Analytics', icon: BarChart3, color: '#059669' },
  { title: 'Export Data', icon: Download, color: '#7C3AED' },
  { title: 'Settings', icon: Settings, color: '#6B7280' }
];

export default function DashboardScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const pulseValue = useSharedValue(1);

  React.useEffect(() => {
    pulseValue.value = withRepeat(
      withSequence(
        withSpring(1.05),
        withSpring(1)
      ),
      -1,
      true
    );
  }, []);

  const animatedPulseStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pulseValue.value }],
    };
  });

  const StatCard = ({ stat, index }: { stat: StatCard; index: number }) => {
    const IconComponent = stat.icon;
    
    return (
      <Animated.View 
        entering={FadeInDown.delay(index * 100)}
        style={styles.statCard}
      >
        <BlurView intensity={20} style={styles.statCardBlur}>
          <View style={styles.statCardHeader}>
            <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
              <IconComponent size={20} color={stat.color} />
            </View>
            <View style={[styles.trendBadge, { backgroundColor: stat.trend === 'up' ? '#DCFCE7' : '#FEE2E2' }]}>
              <TrendingUp size={12} color={stat.trend === 'up' ? '#059669' : '#EF4444'} />
              <Text style={[styles.trendText, { color: stat.trend === 'up' ? '#059669' : '#EF4444' }]}>
                {stat.change}
              </Text>
            </View>
          </View>
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statTitle}>{stat.title}</Text>
        </BlurView>
      </Animated.View>
    );
  };

  const EventRow = ({ event, index }: { event: RecentEvent; index: number }) => (
    <Animated.View 
      entering={FadeInRight.delay(index * 100)}
      style={styles.eventRow}
    >
      <TouchableOpacity style={styles.eventRowContent} activeOpacity={0.8}>
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={1}>{event.title}</Text>
          <Text style={styles.eventDate}>{event.date}</Text>
          <View style={styles.eventStats}>
            <View style={styles.eventStat}>
              <Users size={12} color="#6B7280" />
              <Text style={styles.eventStatText}>{event.attendees}</Text>
            </View>
            <View style={styles.eventStat}>
              <DollarSign size={12} color="#6B7280" />
              <Text style={styles.eventStatText}>{event.revenue}</Text>
            </View>
          </View>
        </View>
        <View style={styles.eventActions}>
          <View style={[
            styles.statusBadge, 
            { backgroundColor: event.status === 'upcoming' ? '#DBEAFE' : 
              event.status === 'live' ? '#DCFCE7' : '#F3F4F6' }
          ]}>
            <Text style={[
              styles.statusText,
              { color: event.status === 'upcoming' ? '#1E40AF' :
                event.status === 'live' ? '#059669' : '#6B7280' }
            ]}>
              {event.status === 'upcoming' ? 'Upcoming' :
               event.status === 'live' ? 'Live' : 'Completed'}
            </Text>
          </View>
          <ChevronRight size={16} color="#9CA3AF" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const QuickAction = ({ action, index }: { action: any; index: number }) => {
    const IconComponent = action.icon;
    
    return (
      <Animated.View 
        entering={FadeInDown.delay(300 + index * 50)}
        style={styles.quickActionCard}
      >
        <TouchableOpacity style={styles.quickActionContent} activeOpacity={0.8}>
          <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}20` }]}>
            <IconComponent size={20} color={action.color} />
          </View>
          <Text style={styles.quickActionText} numberOfLines={2}>{action.title}</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1E40AF', '#7C3AED']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View entering={FadeInDown.delay(100)} style={styles.headerContent}>
            <View>
              <Text style={styles.headerTitle}>Dashboard</Text>
              <Text style={styles.headerSubtitle}>Welcome back, Alex! 👋</Text>
            </View>
            <TouchableOpacity style={styles.notificationButton}>
              <BlurView intensity={80} style={styles.notificationBlur}>
                <Bell size={20} color="#FFFFFF" />
                <Animated.View style={[styles.notificationDot, animatedPulseStyle]} />
              </BlurView>
            </TouchableOpacity>
          </Animated.View>

          {/* Achievement Badge */}
          <Animated.View 
            entering={FadeInDown.delay(200)} 
            style={styles.achievementBadge}
          >
            <BlurView intensity={20} style={styles.achievementContent}>
              <Award size={16} color="#F59E0B" />
              <Text style={styles.achievementText}>Event Creator of the Month! 🏆</Text>
            </BlurView>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Period Selector */}
        <Animated.View 
          entering={FadeInDown.delay(250)}
          style={styles.periodSelector}
        >
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.periodContent}
          >
            {['This Week', 'This Month', 'Last 3 Months', 'This Year'].map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.periodChip,
                  selectedPeriod === period && styles.periodChipActive
                ]}
                onPress={() => setSelectedPeriod(period)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.periodText,
                  selectedPeriod === period && styles.periodTextActive
                ]}>
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatCard key={stat.title} stat={stat} index={index} />
          ))}
        </View>

        {/* Quick Actions */}
        <Animated.View 
          entering={FadeInDown.delay(350)}
          style={styles.section}
        >
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <QuickAction key={action.title} action={action} index={index} />
            ))}
          </View>
        </Animated.View>

        {/* Recent Events */}
        <Animated.View 
          entering={FadeInDown.delay(400)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Events</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.eventsCard}>
            <BlurView intensity={10} style={styles.eventsCardBlur}>
              {recentEvents.map((event, index) => (
                <EventRow key={event.id} event={event} index={index} />
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Analytics Preview */}
        <Animated.View 
          entering={FadeInDown.delay(500)}
          style={styles.section}
        >
          <Text style={styles.sectionTitle}>Analytics Preview</Text>
          <View style={styles.analyticsCard}>
            <BlurView intensity={10} style={styles.analyticsCardBlur}>
              <View style={styles.analyticsHeader}>
                <Text style={styles.analyticsTitle}>Event Performance</Text>
                <TouchableOpacity style={styles.viewDetailsButton}>
                  <Eye size={16} color="#1E40AF" />
                  <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.analyticsMetrics}>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>2.4K</Text>
                  <Text style={styles.metricLabel}>Total Views</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>890</Text>
                  <Text style={styles.metricLabel}>Registrations</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricValue}>37%</Text>
                  <Text style={styles.metricLabel}>Conversion</Text>
                </View>
              </View>
            </BlurView>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 30,
  },
  header: {
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    opacity: 0.8,
  },
  notificationButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  notificationBlur: {
    padding: 12,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: '#EF4444',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  achievementBadge: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  achievementContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    gap: 6,
  },
  achievementText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    marginTop: -15,
  },
  periodSelector: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  periodContent: {
    paddingRight: 20,
  },
  periodChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  periodChipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  periodTextActive: {
    color: '#FFFFFF',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 30,
  },
  statCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statCardBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 16,
  },
  statCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },
  trendText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#1E40AF',
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  quickActionCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionContent: {
    padding: 16,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  eventsCard: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  eventsCardBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  eventRow: {
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  eventRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  eventDate: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  eventStats: {
    flexDirection: 'row',
    gap: 12,
  },
  eventStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventStatText: {
    fontSize: 11,
    color: '#6B7280',
  },
  eventActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
  },
  analyticsCard: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  analyticsCardBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  analyticsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewDetailsText: {
    fontSize: 12,
    color: '#1E40AF',
    fontWeight: '600',
  },
  analyticsMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metric: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
});