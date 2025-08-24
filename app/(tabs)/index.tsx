import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { 
  Search, 
  MapPin, 
  Calendar,
  Users,
  Zap,
  TrendingUp,
  Bell
} from 'lucide-react-native';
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

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  attendees: number;
  price: string;
  image: string;
  category: string;
  isPopular?: boolean;
}

const featuredEvents: Event[] = [
  {
    id: '1',
    title: 'Tech Innovation Summit 2024',
    date: 'Jan 25, 2024',
    location: 'San Francisco, CA',
    attendees: 1250,
    price: 'Free',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg',
    category: 'Technology',
    isPopular: true
  },
  {
    id: '2',
    title: 'Digital Marketing Masterclass',
    date: 'Feb 12, 2024',
    location: 'Online Event',
    attendees: 890,
    price: '$49',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    category: 'Business'
  },
  {
    id: '3',
    title: 'AI & Machine Learning Conference',
    date: 'Mar 8, 2024',
    location: 'New York, NY',
    attendees: 2100,
    price: '$129',
    image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
    category: 'Technology'
  }
];

const categories = [
  { name: 'Technology', icon: '💻', color: '#1E40AF' },
  { name: 'Business', icon: '📈', color: '#059669' },
  { name: 'Design', icon: '🎨', color: '#7C3AED' },
  { name: 'Music', icon: '🎵', color: '#DC2626' },
  { name: 'Sports', icon: '⚽', color: '#EA580C' }
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('Technology');
  const pulseValue = useSharedValue(1);

  useEffect(() => {
    pulseValue.value = withRepeat(
      withSequence(
        withSpring(1.1),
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

  const EventCard = ({ event, index }: { event: Event; index: number }) => (
    <Animated.View 
      entering={FadeInRight.delay(index * 100)}
      style={styles.eventCard}
    >
      <TouchableOpacity activeOpacity={0.9}>
        <View style={styles.eventImageContainer}>
          <Image source={{ uri: event.image }} style={styles.eventImage} />
          {event.isPopular && (
            <Animated.View style={[styles.popularBadge, animatedPulseStyle]}>
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.popularGradient}
              >
                <Zap size={12} color="#FFFFFF" />
                <Text style={styles.popularText}>Popular</Text>
              </LinearGradient>
            </Animated.View>
          )}
          <View style={styles.priceTag}>
            <BlurView intensity={80} style={styles.priceBlur}>
              <Text style={styles.priceText}>{event.price}</Text>
            </BlurView>
          </View>
        </View>
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
          <View style={styles.eventDetails}>
            <View style={styles.eventDetailRow}>
              <Calendar size={14} color="#6B7280" />
              <Text style={styles.eventDetailText}>{event.date}</Text>
            </View>
            <View style={styles.eventDetailRow}>
              <MapPin size={14} color="#6B7280" />
              <Text style={styles.eventDetailText} numberOfLines={1}>{event.location}</Text>
            </View>
            <View style={styles.eventDetailRow}>
              <Users size={14} color="#6B7280" />
              <Text style={styles.eventDetailText}>{event.attendees} attending</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const CategoryChip = ({ category, index }: { category: any; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50)}>
      <TouchableOpacity
        style={[
          styles.categoryChip,
          selectedCategory === category.name && styles.categoryChipActive
        ]}
        onPress={() => setSelectedCategory(category.name)}
        activeOpacity={0.8}
      >
        <Text style={styles.categoryIcon}>{category.icon}</Text>
        <Text style={[
          styles.categoryText,
          selectedCategory === category.name && styles.categoryTextActive
        ]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1E40AF', '#7C3AED']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View entering={FadeInDown.delay(100)} style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.appName}>Planaa</Text>
            <Text style={styles.tagline}>Plan. Register. Attend.</Text>
          </Animated.View>
          
          <Animated.View entering={FadeInDown.delay(200)} style={styles.statsContainer}>
            <View style={styles.statCard}>
              <TrendingUp size={20} color="#10B981" />
              <Text style={styles.statNumber}>24k+</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
            <View style={styles.statCard}>
              <Users size={20} color="#7C3AED" />
              <Text style={styles.statNumber}>500k+</Text>
              <Text style={styles.statLabel}>Users</Text>
            </View>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <Animated.View 
          entering={FadeInDown.delay(300)}
          style={styles.searchSection}
        >
          <BlurView intensity={20} style={styles.searchContainer}>
            <Search size={20} color="#6B7280" style={styles.searchIcon} />
            <Text style={styles.searchPlaceholder}>Search events, locations...</Text>
            <TouchableOpacity style={styles.notificationIcon}>
              <Bell size={20} color="#6B7280" />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </BlurView>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.delay(400)}
          style={styles.section}
        >
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories.map((category, index) => (
              <CategoryChip key={category.name} category={category} index={index} />
            ))}
          </ScrollView>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.delay(500)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Events</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.eventsContainer}
            contentContainerStyle={styles.eventsContent}
          >
            {featuredEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </ScrollView>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.delay(600)}
          style={styles.quickActionsSection}
        >
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionCard} activeOpacity={0.8}>
              <LinearGradient
                colors={['#1E40AF', '#3B82F6']}
                style={styles.quickActionGradient}
              >
                <Calendar size={24} color="#FFFFFF" />
                <Text style={styles.quickActionText}>Create Event</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.quickActionCard} activeOpacity={0.8}>
              <LinearGradient
                colors={['#7C3AED', '#A855F7']}
                style={styles.quickActionGradient}
              >
                <Users size={24} color="#FFFFFF" />
                <Text style={styles.quickActionText}>My Events</Text>
              </LinearGradient>
            </TouchableOpacity>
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
  welcomeSection: {
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 16,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: '#E5E7EB',
    opacity: 0.8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    minWidth: 80,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#E5E7EB',
    marginTop: 2,
  },
  content: {
    flex: 1,
    marginTop: -15,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden',
  },
  searchIcon: {
    marginRight: 12,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 16,
    color: '#6B7280',
  },
  notificationIcon: {
    position: 'relative',
    padding: 4,
  },
  notificationDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    backgroundColor: '#EF4444',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFFFFF',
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
  categoriesContainer: {
    paddingLeft: 20,
  },
  categoriesContent: {
    paddingRight: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryChipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  categoryIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  eventsContainer: {
    paddingLeft: 20,
  },
  eventsContent: {
    paddingRight: 20,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginRight: 16,
    width: width * 0.75,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  eventImageContainer: {
    position: 'relative',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  popularBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  popularGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  popularText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 4,
  },
  priceTag: {
    position: 'absolute',
    top: 12,
    right: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  priceBlur: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  eventInfo: {
    padding: 16,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
    lineHeight: 22,
  },
  eventDetails: {
    gap: 6,
  },
  eventDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventDetailText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 6,
    flex: 1,
  },
  quickActionsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  quickActionGradient: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 8,
  },
});