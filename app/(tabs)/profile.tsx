import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Switch,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { User, Settings, Bell, Shield, CreditCard, CircleHelp as HelpCircle, LogOut, CreditCard as Edit3, Award, Calendar, Users, Star, ChevronRight, Crown, Heart } from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}

const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Event Creator',
    description: 'Created your first event',
    icon: '🎯',
    earned: true
  },
  {
    id: '2',
    title: 'Popular Host',
    description: 'Hosted event with 100+ attendees',
    icon: '🌟',
    earned: true
  },
  {
    id: '3',
    title: 'Community Builder',
    description: 'Hosted 10+ events',
    icon: '🏗️',
    earned: true
  },
  {
    id: '4',
    title: 'Rising Star',
    description: 'Earned 50+ reviews',
    icon: '⭐',
    earned: false
  }
];

const menuItems = [
  { title: 'Account Settings', icon: Settings, color: '#6B7280', hasSwitch: false },
  { title: 'Notifications', icon: Bell, color: '#1E40AF', hasSwitch: true },
  { title: 'Privacy & Security', icon: Shield, color: '#059669', hasSwitch: false },
  { title: 'Payment Methods', icon: CreditCard, color: '#7C3AED', hasSwitch: false },
  { title: 'Help & Support', icon: HelpCircle, color: '#F59E0B', hasSwitch: false },
];

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const scaleValue = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.value }],
  }));

  const handleLogout = () => {
    scaleValue.value = withSpring(0.95, {}, () => {
      scaleValue.value = withSpring(1);
    });

    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {
          // Handle logout logic
          console.log('User logged out');
        }}
      ]
    );
  };

  const Achievement = ({ achievement, index }: { achievement: Achievement; index: number }) => (
    <Animated.View 
      entering={FadeInRight.delay(index * 100)}
      style={[styles.achievementCard, !achievement.earned && styles.achievementCardLocked]}
    >
      <View style={styles.achievementContent}>
        <Text style={styles.achievementIcon}>{achievement.icon}</Text>
        <View style={styles.achievementInfo}>
          <Text style={[
            styles.achievementTitle,
            !achievement.earned && styles.achievementTitleLocked
          ]}>
            {achievement.title}
          </Text>
          <Text style={[
            styles.achievementDescription,
            !achievement.earned && styles.achievementDescriptionLocked
          ]}>
            {achievement.description}
          </Text>
        </View>
        {achievement.earned && (
          <View style={styles.earnedBadge}>
            <Award size={16} color="#10B981" />
          </View>
        )}
      </View>
    </Animated.View>
  );

  const MenuItem = ({ item, index }: { item: any; index: number }) => {
    const IconComponent = item.icon;
    
    return (
      <Animated.View entering={FadeInDown.delay(300 + index * 50)}>
        <TouchableOpacity 
          style={styles.menuItem}
          activeOpacity={0.8}
          onPress={() => {
            if (item.title === 'Notifications' && item.hasSwitch) return;
            console.log(`Pressed: ${item.title}`);
          }}
        >
          <View style={styles.menuItemLeft}>
            <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
              <IconComponent size={20} color={item.color} />
            </View>
            <Text style={styles.menuItemText}>{item.title}</Text>
          </View>
          <View style={styles.menuItemRight}>
            {item.hasSwitch ? (
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: '#E5E7EB', true: '#1E40AF' }}
                thumbColor="#FFFFFF"
              />
            ) : (
              <ChevronRight size={20} color="#9CA3AF" />
            )}
          </View>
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
          <Animated.View entering={FadeInDown.delay(100)} style={styles.profileSection}>
            <View style={styles.profileImageContainer}>
              <Image 
                source={{ uri: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg' }}
                style={styles.profileImage}
              />
              <TouchableOpacity style={styles.editButton}>
                <BlurView intensity={80} style={styles.editButtonBlur}>
                  <Edit3 size={14} color="#FFFFFF" />
                </BlurView>
              </TouchableOpacity>
            </View>
            
            <View style={styles.profileInfo}>
              <View style={styles.nameSection}>
                <Text style={styles.userName}>Alex Johnson</Text>
                <View style={styles.premiumBadge}>
                  <Crown size={12} color="#F59E0B" />
                  <Text style={styles.premiumText}>Pro</Text>
                </View>
              </View>
              <Text style={styles.userEmail}>alex.johnson@email.com</Text>
              <Text style={styles.userJoinDate}>Event Organizer since 2023</Text>
            </View>
          </Animated.View>

          <Animated.View 
            entering={FadeInDown.delay(200)}
            style={styles.statsSection}
          >
            <View style={styles.statCard}>
              <Calendar size={18} color="#10B981" />
              <Text style={styles.statNumber}>24</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
            <View style={styles.statCard}>
              <Users size={18} color="#7C3AED" />
              <Text style={styles.statNumber}>3.4K</Text>
              <Text style={styles.statLabel}>Attendees</Text>
            </View>
            <View style={styles.statCard}>
              <Star size={18} color="#F59E0B" />
              <Text style={styles.statNumber}>4.9</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Achievements Section */}
        <Animated.View 
          entering={FadeInDown.delay(250)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.achievementsContent}
            style={styles.achievementsContainer}
          >
            {achievements.map((achievement, index) => (
              <Achievement key={achievement.id} achievement={achievement} index={index} />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Quick Stats Card */}
        <Animated.View 
          entering={FadeInDown.delay(300)}
          style={styles.quickStatsCard}
        >
          <BlurView intensity={10} style={styles.quickStatsBlur}>
            <View style={styles.quickStatsHeader}>
              <Text style={styles.quickStatsTitle}>This Month</Text>
              <Heart size={16} color="#EF4444" />
            </View>
            <View style={styles.quickStatsGrid}>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatNumber}>5</Text>
                <Text style={styles.quickStatLabel}>Events Created</Text>
              </View>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatNumber}>890</Text>
                <Text style={styles.quickStatLabel}>New Attendees</Text>
              </View>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatNumber}>$2.4K</Text>
                <Text style={styles.quickStatLabel}>Revenue</Text>
              </View>
              <View style={styles.quickStat}>
                <Text style={styles.quickStatNumber}>4.8</Text>
                <Text style={styles.quickStatLabel}>Avg Rating</Text>
              </View>
            </View>
          </BlurView>
        </Animated.View>

        {/* Menu Section */}
        <Animated.View 
          entering={FadeInDown.delay(350)}
          style={styles.section}
        >
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.menuCard}>
            <BlurView intensity={10} style={styles.menuCardBlur}>
              {menuItems.map((item, index) => (
                <MenuItem key={item.title} item={item} index={index} />
              ))}
            </BlurView>
          </View>
        </Animated.View>

        {/* Logout Button */}
        <Animated.View 
          entering={FadeInDown.delay(500)}
          style={[styles.logoutContainer, animatedStyle]}
        >
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={['#EF4444', '#DC2626']}
              style={styles.logoutGradient}
            >
              <LogOut size={20} color="#FFFFFF" />
              <Text style={styles.logoutText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>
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
  profileSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderRadius: 12,
    overflow: 'hidden',
  },
  editButtonBlur: {
    padding: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  profileInfo: {
    alignItems: 'center',
  },
  nameSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 4,
  },
  premiumText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#F59E0B',
  },
  userEmail: {
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  userJoinDate: {
    fontSize: 12,
    color: '#E5E7EB',
    opacity: 0.8,
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    minWidth: 70,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 6,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#E5E7EB',
  },
  content: {
    flex: 1,
    marginTop: -15,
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
  achievementsContainer: {
    paddingLeft: 20,
  },
  achievementsContent: {
    paddingRight: 20,
  },
  achievementCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginRight: 12,
    width: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  achievementCardLocked: {
    backgroundColor: '#F3F4F6',
    opacity: 0.6,
  },
  achievementContent: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  achievementTitleLocked: {
    color: '#9CA3AF',
  },
  achievementDescription: {
    fontSize: 11,
    color: '#6B7280',
    lineHeight: 16,
  },
  achievementDescriptionLocked: {
    color: '#9CA3AF',
  },
  earnedBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 8,
    padding: 4,
  },
  quickStatsCard: {
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 16,
    overflow: 'hidden',
  },
  quickStatsBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
  },
  quickStatsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  quickStatsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  quickStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickStat: {
    alignItems: 'center',
  },
  quickStatNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  quickStatLabel: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
  },
  menuCard: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  menuCardBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  menuItemRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutContainer: {
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  logoutButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});