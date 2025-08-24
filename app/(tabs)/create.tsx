import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  TextInput,
  Image,
  Switch,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { 
  Camera,
  MapPin, 
  Calendar,
  Clock,
  Users,
  DollarSign,
  Globe,
  Video,
  Plus,
  X,
  Check
} from 'lucide-react-native';
import Animated, { 
  FadeInDown, 
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';

interface TicketType {
  id: string;
  name: string;
  price: string;
  quantity: string;
  description: string;
}

export default function CreateEventScreen() {
  const [eventTitle, setEventTitle] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [isOnline, setIsOnline] = useState(false);
  const [streamUrl, setStreamUrl] = useState('');
  const [maxAttendees, setMaxAttendees] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Technology');
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>([
    { id: '1', name: 'General', price: '0', quantity: '100', description: 'Standard admission' }
  ]);
  const [tags, setTags] = useState<string[]>(['conference', 'networking']);
  const [newTag, setNewTag] = useState('');

  const categories = ['Technology', 'Business', 'Design', 'Music', 'Sports', 'Education', 'Food', 'Health'];

  const scaleValue = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scaleValue.value }],
  }));

  const handleCreateEvent = () => {
    scaleValue.value = withSpring(0.95, {}, () => {
      scaleValue.value = withSpring(1);
    });
    
    // Validation
    if (!eventTitle.trim() || !eventDescription.trim() || !eventDate || !eventTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Success!',
      'Event created successfully! 🎉',
      [
        { text: 'OK', onPress: () => {
          // Reset form or navigate to event details
        }}
      ]
    );
  };

  const addTicketType = () => {
    const newTicket: TicketType = {
      id: Date.now().toString(),
      name: '',
      price: '0',
      quantity: '0',
      description: ''
    };
    setTicketTypes([...ticketTypes, newTicket]);
  };

  const removeTicketType = (id: string) => {
    setTicketTypes(ticketTypes.filter(ticket => ticket.id !== id));
  };

  const updateTicketType = (id: string, field: keyof TicketType, value: string) => {
    setTicketTypes(ticketTypes.map(ticket =>
      ticket.id === id ? { ...ticket, [field]: value } : ticket
    ));
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim().toLowerCase())) {
      setTags([...tags, newTag.trim().toLowerCase()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1E40AF', '#7C3AED']}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <Animated.View entering={FadeInDown.delay(100)}>
            <Text style={styles.headerTitle}>Create Event</Text>
            <Text style={styles.headerSubtitle}>Make your event memorable</Text>
          </Animated.View>
        </View>
      </LinearGradient>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <Animated.View 
          entering={FadeInDown.delay(200)}
          style={styles.formCard}
        >
          <BlurView intensity={20} style={styles.cardBlur}>
            {/* Event Image Upload */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Event Banner</Text>
              <TouchableOpacity style={styles.imageUpload} activeOpacity={0.8}>
                <LinearGradient
                  colors={['#F3F4F6', '#E5E7EB']}
                  style={styles.imageUploadGradient}
                >
                  <Camera size={32} color="#6B7280" />
                  <Text style={styles.imageUploadText}>Upload Event Banner</Text>
                  <Text style={styles.imageUploadSubtext}>Recommended: 1200x600px</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Event Details */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Event Details</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Event Title *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter event title..."
                  value={eventTitle}
                  onChangeText={setEventTitle}
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description *</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  placeholder="Describe your event..."
                  value={eventDescription}
                  onChangeText={setEventDescription}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.inputLabel}>Date *</Text>
                  <TouchableOpacity style={styles.dateInput}>
                    <Calendar size={16} color="#6B7280" />
                    <TextInput
                      style={styles.dateInputText}
                      placeholder="Select date"
                      value={eventDate}
                      onChangeText={setEventDate}
                      placeholderTextColor="#9CA3AF"
                    />
                  </TouchableOpacity>
                </View>

                <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                  <Text style={styles.inputLabel}>Time *</Text>
                  <TouchableOpacity style={styles.dateInput}>
                    <Clock size={16} color="#6B7280" />
                    <TextInput
                      style={styles.dateInputText}
                      placeholder="Select time"
                      value={eventTime}
                      onChangeText={setEventTime}
                      placeholderTextColor="#9CA3AF"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Category</Text>
                <ScrollView 
                  horizontal 
                  showsHorizontalScrollIndicator={false}
                  style={styles.categoriesContainer}
                >
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryChip,
                        selectedCategory === category && styles.categoryChipActive
                      ]}
                      onPress={() => setSelectedCategory(category)}
                      activeOpacity={0.8}
                    >
                      <Text style={[
                        styles.categoryText,
                        selectedCategory === category && styles.categoryTextActive
                      ]}>
                        {category}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            {/* Location & Online Settings */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Location & Format</Text>
                <View style={styles.onlineToggle}>
                  <Text style={styles.toggleLabel}>Online Event</Text>
                  <Switch
                    value={isOnline}
                    onValueChange={setIsOnline}
                    trackColor={{ false: '#E5E7EB', true: '#1E40AF' }}
                    thumbColor={isOnline ? '#FFFFFF' : '#FFFFFF'}
                  />
                </View>
              </View>

              {!isOnline && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Venue Address</Text>
                  <View style={styles.iconInput}>
                    <MapPin size={16} color="#6B7280" />
                    <TextInput
                      style={styles.iconInputText}
                      placeholder="Enter venue address..."
                      value={eventLocation}
                      onChangeText={setEventLocation}
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </View>
              )}

              {isOnline && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Stream URL</Text>
                  <View style={styles.iconInput}>
                    <Video size={16} color="#6B7280" />
                    <TextInput
                      style={styles.iconInputText}
                      placeholder="https://zoom.us/..."
                      value={streamUrl}
                      onChangeText={setStreamUrl}
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </View>
              )}

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Maximum Attendees</Text>
                <View style={styles.iconInput}>
                  <Users size={16} color="#6B7280" />
                  <TextInput
                    style={styles.iconInputText}
                    placeholder="Enter max capacity..."
                    value={maxAttendees}
                    onChangeText={setMaxAttendees}
                    keyboardType="numeric"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
            </View>

            {/* Ticket Types */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Ticket Types</Text>
                <TouchableOpacity style={styles.addButton} onPress={addTicketType}>
                  <Plus size={16} color="#1E40AF" />
                  <Text style={styles.addButtonText}>Add Ticket</Text>
                </TouchableOpacity>
              </View>

              {ticketTypes.map((ticket, index) => (
                <Animated.View 
                  key={ticket.id}
                  entering={FadeInUp.delay(index * 100)}
                  style={styles.ticketCard}
                >
                  <View style={styles.ticketHeader}>
                    <Text style={styles.ticketTitle}>Ticket Type {index + 1}</Text>
                    {ticketTypes.length > 1 && (
                      <TouchableOpacity 
                        onPress={() => removeTicketType(ticket.id)}
                        style={styles.removeButton}
                      >
                        <X size={16} color="#EF4444" />
                      </TouchableOpacity>
                    )}
                  </View>

                  <View style={styles.ticketInputs}>
                    <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                      <Text style={styles.ticketLabel}>Name</Text>
                      <TextInput
                        style={styles.ticketInput}
                        placeholder="General, VIP..."
                        value={ticket.name}
                        onChangeText={(value) => updateTicketType(ticket.id, 'name', value)}
                        placeholderTextColor="#9CA3AF"
                      />
                    </View>

                    <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                      <Text style={styles.ticketLabel}>Price ($)</Text>
                      <TextInput
                        style={styles.ticketInput}
                        placeholder="0"
                        value={ticket.price}
                        onChangeText={(value) => updateTicketType(ticket.id, 'price', value)}
                        keyboardType="numeric"
                        placeholderTextColor="#9CA3AF"
                      />
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.ticketLabel}>Available Quantity</Text>
                    <TextInput
                      style={styles.ticketInput}
                      placeholder="Enter quantity..."
                      value={ticket.quantity}
                      onChangeText={(value) => updateTicketType(ticket.id, 'quantity', value)}
                      keyboardType="numeric"
                      placeholderTextColor="#9CA3AF"
                    />
                  </View>
                </Animated.View>
              ))}
            </View>

            {/* Tags */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Tags</Text>
              
              <View style={styles.tagsContainer}>
                {tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                    <TouchableOpacity onPress={() => removeTag(tag)}>
                      <X size={14} color="#6B7280" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>

              <View style={styles.addTagContainer}>
                <TextInput
                  style={styles.tagInput}
                  placeholder="Add tag..."
                  value={newTag}
                  onChangeText={setNewTag}
                  onSubmitEditing={addTag}
                  placeholderTextColor="#9CA3AF"
                />
                <TouchableOpacity style={styles.addTagButton} onPress={addTag}>
                  <Plus size={16} color="#1E40AF" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Create Button */}
            <Animated.View 
              style={[styles.createButtonContainer, animatedStyle]}
              entering={FadeInUp.delay(600)}
            >
              <TouchableOpacity 
                style={styles.createButton}
                onPress={handleCreateEvent}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={['#1E40AF', '#7C3AED']}
                  style={styles.createButtonGradient}
                >
                  <Check size={20} color="#FFFFFF" />
                  <Text style={styles.createButtonText}>Create Event</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          </BlurView>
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
  formCard: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 40,
  },
  cardBlur: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  imageUpload: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  imageUploadGradient: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  imageUploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 12,
  },
  imageUploadSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  rowInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dateInputText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 8,
  },
  iconInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  iconInputText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 8,
  },
  categoriesContainer: {
    marginTop: 8,
  },
  categoryChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryChipActive: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  onlineToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
  },
  ticketCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ticketTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  removeButton: {
    padding: 4,
  },
  ticketInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  ticketLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  ticketInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F2937',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E40AF',
  },
  addTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tagInput: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F2937',
  },
  addTagButton: {
    backgroundColor: '#EEF2FF',
    padding: 8,
    borderRadius: 8,
  },
  createButtonContainer: {
    marginTop: 8,
  },
  createButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  createButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});