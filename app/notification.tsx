import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const notificationData = {
  unreadCount: 3,
  notifications: [
    {
      id: 1,
      type: 'booking',
      title: 'Booking Confirmed',
      message: 'Your bus booking from Bangalore to Chennai has been confirmed. Seat: A12',
      time: '2 minutes ago',
      isRead: false,
      icon: 'check-circle',
      color: '#4CAF50',
      action: 'View Details'
    },
    {
      id: 2,
      type: 'offer',
      title: 'Special Offer!',
      message: 'Get 20% off on your next parcel delivery. Use code: PARCEL20',
      time: '1 hour ago',
      isRead: false,
      icon: 'local-offer',
      color: '#FFD600',
      action: 'Claim Now'
    },
    {
      id: 3,
      type: 'tracking',
      title: 'Package Update',
      message: 'Your parcel has reached the delivery hub. Expected delivery: Today 4:30 PM',
      time: '3 hours ago',
      isRead: false,
      icon: 'local-shipping',
      color: '#2196F3',
      action: 'Track Now'
    },
    {
      id: 4,
      type: 'payment',
      title: 'Payment Successful',
      message: 'Payment of ₹1,250 has been processed successfully for booking #BK123456',
      time: '1 day ago',
      isRead: true,
      icon: 'payment',
      color: '#4CAF50',
      action: 'View Receipt'
    },
    {
      id: 5,
      type: 'reminder',
      title: 'Trip Reminder',
      message: 'Your bus to Chennai departs in 2 hours. Don\'t forget to reach the station on time.',
      time: '2 days ago',
      isRead: true,
      icon: 'schedule',
      color: '#FF9800',
      action: 'View Details'
    },
    {
      id: 6,
      type: 'support',
      title: 'Support Ticket Resolved',
      message: 'Your support ticket #ST789 has been resolved. Thank you for your patience.',
      time: '3 days ago',
      isRead: true,
      icon: 'support-agent',
      color: '#9C27B0',
      action: 'View Details'
    }
  ]
};

const notificationCategories = [
  { name: 'All', count: 6, active: true },
  { name: 'Bookings', count: 2, active: false },
  { name: 'Offers', count: 1, active: false },
  { name: 'Payments', count: 1, active: false },
  { name: 'Support', count: 1, active: false }
];

const Notification = () => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const getNotificationIcon = (icon: string) => {
    switch (icon) {
      case 'check-circle':
        return <MaterialIcons name="check-circle" size={24} color="#4CAF50" />;
      case 'local-offer':
        return <MaterialIcons name="local-offer" size={24} color="#FFD600" />;
      case 'local-shipping':
        return <MaterialIcons name="local-shipping" size={24} color="#2196F3" />;
      case 'payment':
        return <MaterialIcons name="payment" size={24} color="#4CAF50" />;
      case 'schedule':
        return <MaterialIcons name="schedule" size={24} color="#FF9800" />;
      case 'support-agent':
        return <MaterialIcons name="support-agent" size={24} color="#9C27B0" />;
      default:
        return <MaterialIcons name="notifications" size={24} color="#666" />;
    }
  };

  const filteredNotifications = notificationData.notifications.filter(notification => {
    if (showUnreadOnly && notification.isRead) return false;
    if (selectedCategory !== 'All') {
      return notification.type === selectedCategory.toLowerCase().slice(0, -1);
    }
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Notifications</Text>
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Card */}
        <View style={styles.statsCard}>
          <View style={styles.statsLeft}>
            <Text style={styles.statsTitle}>You have</Text>
            <Text style={styles.unreadCount}>{notificationData.unreadCount}</Text>
            <Text style={styles.statsSubtitle}>unread notifications</Text>
          </View>
          <View style={styles.statsRight}>
            <MaterialIcons name="notifications-active" size={48} color="#FFD600" />
          </View>
        </View>

        {/* Filter Section */}
        <View style={styles.filterSection}>
          <View style={styles.filterHeader}>
            <Text style={styles.sectionLabel}>Filter by Category</Text>
            <View style={styles.unreadToggle}>
              <Text style={styles.toggleLabel}>Unread Only</Text>
              <Switch
                value={showUnreadOnly}
                onValueChange={setShowUnreadOnly}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={showUnreadOnly ? '#0a2342' : '#f4f3f4'}
              />
            </View>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
            {notificationCategories.map((category, index) => (
              <TouchableOpacity
                key={category.name}
                style={[
                  styles.categoryChip,
                  selectedCategory === category.name && styles.selectedCategoryChip
                ]}
                onPress={() => setSelectedCategory(category.name)}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category.name && styles.selectedCategoryText
                ]}>
                  {category.name}
                </Text>
                <View style={[
                  styles.categoryBadge,
                  selectedCategory === category.name && styles.selectedCategoryBadge
                ]}>
                  <Text style={[
                    styles.categoryCount,
                    selectedCategory === category.name && styles.selectedCategoryCount
                  ]}>
                    {category.count}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Notifications List */}
        <View style={styles.notificationsContainer}>
          <Text style={styles.sectionLabel}>
            {selectedCategory === 'All' ? 'All Notifications' : `${selectedCategory} Notifications`}
          </Text>
          
          {filteredNotifications.length === 0 ? (
            <View style={styles.emptyState}>
              <MaterialIcons name="notifications-none" size={64} color="#666" />
              <Text style={styles.emptyTitle}>No notifications</Text>
              <Text style={styles.emptySubtitle}>
                {showUnreadOnly ? 'You\'re all caught up!' : 'You\'ll see notifications here'}
              </Text>
            </View>
          ) : (
            filteredNotifications.map((notification) => (
              <View key={notification.id} style={[
                styles.notificationCard,
                !notification.isRead && styles.unreadCard
              ]}>
                <View style={styles.notificationLeft}>
                  <View style={[styles.notificationIcon, { backgroundColor: notification.color + '20' }]}>
                    {getNotificationIcon(notification.icon)}
                  </View>
                  {!notification.isRead && <View style={styles.unreadDot} />}
                </View>
                
                <View style={styles.notificationContent}>
                  <View style={styles.notificationHeader}>
                    <Text style={[
                      styles.notificationTitle,
                      !notification.isRead && styles.unreadTitle
                    ]}>
                      {notification.title}
                    </Text>
                    <Text style={styles.notificationTime}>{notification.time}</Text>
                  </View>
                  
                  <Text style={styles.notificationMessage}>{notification.message}</Text>
                  
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>{notification.action}</Text>
                    <MaterialIcons name="arrow-forward" size={16} color="#FFD600" />
                  </TouchableOpacity>
                </View>
                
                <TouchableOpacity style={styles.moreButton}>
                  <MaterialIcons name="more-vert" size={20} color="#666" />
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="mark-email-read" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Mark All Read</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="settings" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="archive" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Archive</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="refresh" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Navbar active="Notifications" />
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backButton: {
    width: 24,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 4,
    textAlign: 'center',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  clearButtonText: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsLeft: {
    flex: 1,
  },
  statsTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  unreadCount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 4,
  },
  statsSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  statsRight: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterSection: {
    marginBottom: 24,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  unreadToggle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleLabel: {
    color: 'white',
    fontSize: 14,
    marginRight: 8,
  },
  categoryScroll: {
    paddingLeft: 16,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  selectedCategoryChip: {
    backgroundColor: '#FFD600',
  },
  categoryText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 8,
  },
  selectedCategoryText: {
    color: '#0a2342',
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  selectedCategoryBadge: {
    backgroundColor: '#0a2342',
  },
  categoryCount: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedCategoryCount: {
    color: '#FFD600',
  },
  notificationsContainer: {
    marginBottom: 24,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  notificationCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  unreadCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FFD600',
  },
  notificationLeft: {
    position: 'relative',
    marginRight: 12,
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFD600',
    borderWidth: 2,
    borderColor: 'white',
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a2342',
    flex: 1,
    marginRight: 8,
  },
  unreadTitle: {
    fontWeight: 'bold',
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  actionButtonText: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  moreButton: {
    padding: 4,
  },
  quickActionsContainer: {
    marginBottom: 80,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  actionCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    width: '47%',
    height: 100,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    fontSize: 14,
    color: '#0a2342',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default Notification;
