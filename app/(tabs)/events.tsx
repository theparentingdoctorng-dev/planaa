import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Dimensions,
  TextInput
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { 
  Search, 
  Filter,
  MapPin, 
  Calendar,
  Users,
  Clock,
  Heart,
  Share2,
  Bookmark
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  price: string;
  image: string;
  category: string;
  organizer: string;
  description: string;
  isBookmarked?: boolean;
  isLiked?: boolean;
}

const events: Event[] = [
  {
    id: '1',
    title: 'React Native Conference 2024',
    date: 'Jan 25, 2024',
    time: '9:00 AM - 6:00 PM',
    location: 'San Francisco Convention Center',
    attendees: 1250,
    maxAttendees: 1500,
    price: 'Free',
    image: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg',
    category: 'Technology',
    organizer: 'React Native Community',
    description: 'Join developers from around the world for the biggest React Native conference.',
    isBookmarked: true
  },
  {
    id: '2',
    title: 'Digital Marketing Summit',
    date: 'Feb 12, 2024',
    time: '10:00 AM - 4:00 PM',
    location: 'Online Event',
    attendees: 890,
    maxAttendees: 1000,
    price: '$49',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    category: 'Business',
    organizer: 'Marketing Pro',
    description: 'Learn the latest digital marketing strategies from industry experts.',
    isLiked: true
  },
  {
    id: '3',
    title: 'AI & Future Tech Expo',
    date: 'Mar 8, 2024',
    time: '8:00 AM - 8:00 PM',
    location: 'New York Tech Center',
    attendees: 2100,
    maxAttendees: 2500,
    price: '$129',
    image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
    category: 'Technology',
    organizer: 'Future Tech Inc',
    description: 'Explore the cutting-edge world of artificial intelligence and emerging technologies.'
  },
  {
    id: '4',
    title: 'Creative Design Workshop',
    date: 'Mar 15, 2024',
    time: '2:00 PM - 6:00 PM',
    location: 'Design Studio LA',
    attendees: 45,
    maxAttendees: 50,
    price: '$75',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
    category: 'Design',
    organizer: 'Creative Minds',
    description: 'Hands-on workshop for designers to learn new creative techniques.'
  }
];

const filterOptions = ['All', 'This Week', 'This Month', 'Free Events', 'Paid Events'];

export default function EventsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [bookmarkedEvents, setBookmarkedEvents] = useState<Set<string>>(new Set(['1']));
  const [likedEvents, setLikedEvents] = useState<Set<string>>(new Set(['2']));

  const toggleBookmark = (eventId: string) => {
    const newBookmarked = new Set(bookmarkedEvents);
    if (newBookmarked.has(eventId)) {
      newBookmarked.delete(eventId);
    } else {
      newBookmarked.add(eventId);
    }
    setBookmarkedEvents(newBookmarked);
  };

  const toggleLike = (eventId: string) => {
    const newLiked = new Set(likedEvents);
    if (newLiked.has(eventId)) {
      newLiked.delete(eventId);
    } else {
      newLiked.add(eventId);
    }
    setLikedEvents(newLiked);
  };

  const EventCard = ({ event, index }: { event: Event; index: number }) => {
    const scaleValue = useSharedValue(1);
    
    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scaleValue.value }],
    }));

    const handlePress = () => {
      scaleValue.value = withSpring(0.95, {}, () => {
        scaleValue.value = withSpring(1);
      });
    };

    const attendancePercentage = (event.attendees / event.maxAttendees) * 100;

    return (
      <Animated.View 
        entering={FadeInUp.delay(index * 100)}
        style={[styles.eventCard, animatedStyle]}
      >
        <TouchableOpacity activeOpacity={1} onPress={handlePress}>
          <View style={styles.eventImageContainer}>
            <Image source={{ uri: event.image }} style={styles.eventImage} />
            
            {/* Overlay gradient */}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.imageOverlay}
            />
            
            {/* Actions */}
            <View style={styles.eventActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => toggleBookmark(event.id)}
              >
                <BlurView intensity={80} style={styles.actionButtonBlur}>
                  <Bookmark 
                    size={18} 
                    color={bookmarkedEvents.has(event.id) ? '#1E40AF' : '#FFFFFF'} 
                    fill={bookmarkedEvents.has(event.id) ? '#1E40AF' : 'transparent'}
                  />
                </BlurView>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <BlurView intensity={80} style={styles.actionButtonBlur}>
                  <Share2 size={18} color="#FFFFFF" />
                </BlurView>
              </TouchableOpacity>
            </View>

            {/* Price tag */}
            <View style={styles.priceTag}>
              <BlurView intensity={80} style={styles.priceBlur}>
                <Text style={styles.priceText}>{event.price}</Text>
              </BlurView>
            </View>
          </View>

          <View style={styles.eventInfo}>
            <View style={styles.eventHeader}>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryText}>{event.category}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleLike(event.id)}>
                <Heart 
                  size={18} 
                  color={likedEvents.has(event.id) ? '#EF4444' : '#9CA3AF'} 
                  fill={likedEvents.has(event.id) ? '#EF4444' : 'transparent'}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.eventTitle} numberOfLines={2}>{event.title}</Text>
            <Text style={styles.organizer}>by {event.organizer}</Text>

            <View style={styles.eventDetails}>
              <View style={styles.eventDetailRow}>
                <Calendar size={14} color="#6B7280" />
                <Text style={styles.eventDetailText}>{event.date}</Text>
              </View>
              <View style={styles.eventDetailRow}>
                <Clock size={14} color="#6B7280" />
                <Text style={styles.eventDetailText}>{event.time}</Text>
              </View>
              <View style={styles.eventDetailRow}>
                <MapPin size={14} color="#6B7280" />
                <Text style={styles.eventDetailText} numberOfLines={1}>{event.location}</Text>
              </View>
            </View>

            {/* Attendance bar */}
            <View style={styles.attendanceSection}>
              <View style={styles.attendanceBar}>
                <View 
                  style={[
                    styles.attendanceProgress,
                    { 
                      width: `${attendancePercentage}%`,
                      backgroundColor: attendancePercentage > 80 ? '#EF4444' : '#10B981'
                    }
                  ]} 
                />
              </View>
              <View style={styles.attendanceInfo}>
                <Users size={12} color="#6B7280" />
                <Text style={styles.attendanceText}>
                  {event.attendees}/{event.maxAttendees} attending
                </Text>
              </View>
            </View>

            <TouchableOpacity style={styles.registerButton} activeOpacity={0.8}>
              <LinearGradient
                colors={['#1E40AF', '#7C3AED']}
                style={styles.registerGradient}
              >
                <Text style={styles.registerButtonText}>Register Now</Text>
              </LinearGradient>
            </TouchableOpacity>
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
          <Animated.View entering={FadeInDown.delay(100)}>
            <Text style={styles.headerTitle}>Events</Text>
            <Text style={styles.headerSubtitle}>Discover amazing events around you</Text>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Search Section */}
        <Animated.View 
          entering={FadeInDown.delay(200)}
          style={styles.searchSection}
        >
          <BlurView intensity={20} style={styles.searchContainer}>
            <Search size={20} color="#6B7280" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search events..."
              placeholderTextColor="#6B7280"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.filterButton}>
              <Filter size={20} color="#6B7280" />
            </TouchableOpacity>
          </BlurView>
        </Animated.View>

        {/* Filter Section */}
        <Animated.View 
          entering={FadeInDown.delay(300)}
          style={styles.filterSection}
        >
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersContent}
          >
            {filterOptions.map((filter, index) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  selectedFilter === filter && styles.filterChipActive
                ]}
                onPress={() => setSelectedFilter(filter)}
                activeOpacity={0.8}
              >
                <Text style={[
                  styles.filterText,
                  selectedFilter === filter && styles.filterTextActive
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Events List */}
        <View style={styles.eventsSection}>
          {events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </View>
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
  content: {
    flex: 1,
    marginTop: -15,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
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
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  filterButton: {
    padding: 4,
  },
  filterSection: {
    marginBottom: 20,
  },
  filtersContent: {
    paddingHorizontal: 20,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterChipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  eventsSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 12,
  },
  eventImageContainer: {
    position: 'relative',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  eventActions: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionButtonBlur: {
    padding: 8,
  },
  priceTag: {
    position: 'absolute',
    top: 16,
    left: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  priceBlur: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  priceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  eventInfo: {
    padding: 20,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
    lineHeight: 24,
  },
  organizer: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 16,
  },
  eventDetails: {
    gap: 8,
    marginBottom: 16,
  },
  eventDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventDetailText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 8,
    flex: 1,
  },
  attendanceSection: {
    marginBottom: 16,
  },
  attendanceBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 8,
  },
  attendanceProgress: {
    height: '100%',
    borderRadius: 2,
  },
  attendanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendanceText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  registerButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  registerGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});