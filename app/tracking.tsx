import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const trackingData = {
  activeTrackings: [
    {
      id: 1,
      type: 'Bus',
      trackingNumber: 'TRK123456789',
      route: 'Bangalore → Chennai',
      status: 'In Transit',
      currentLocation: 'Near Salem',
      estimatedArrival: '2:30 PM',
      progress: 65,
      vehicleNumber: 'KA-01-AB-1234',
      driverName: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      timeline: [
        { time: '10:00 AM', location: 'Bangalore', status: 'Departed', completed: true },
        { time: '11:30 AM', location: 'Near Hosur', status: 'In Transit', completed: true },
        { time: '1:15 PM', location: 'Near Salem', status: 'In Transit', completed: true },
        { time: '2:30 PM', location: 'Chennai', status: 'Arriving', completed: false },
      ]
    },
    {
      id: 2,
      type: 'Parcel',
      trackingNumber: 'PKG987654321',
      route: 'Mumbai → Delhi',
      status: 'Out for Delivery',
      currentLocation: 'Near Gurgaon',
      estimatedArrival: '4:15 PM',
      progress: 85,
      courierName: 'Amit Singh',
      phone: '+91 98765 43211',
      timeline: [
        { time: '9:00 AM', location: 'Mumbai', status: 'Picked Up', completed: true },
        { time: '2:00 PM', location: 'Delhi Hub', status: 'Arrived', completed: true },
        { time: '3:30 PM', location: 'Near Gurgaon', status: 'Out for Delivery', completed: true },
        { time: '4:15 PM', location: 'Delhi', status: 'Delivered', completed: false },
      ]
    }
  ],
  recentTrackings: [
    {
      id: 3,
      type: 'Car Pool',
      trackingNumber: 'CAR456789123',
      route: 'Hyderabad → Bangalore',
      status: 'Completed',
      completedDate: 'Yesterday',
      driverName: 'Priya Sharma'
    },
    {
      id: 4,
      type: 'Parcel',
      trackingNumber: 'PKG789123456',
      route: 'Chennai → Mumbai',
      status: 'Delivered',
      completedDate: '2 days ago',
      courierName: 'Rahul Verma'
    }
  ]
};

const Tracking = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTracking, setSelectedTracking] = useState(1);
  const [showTimeline, setShowTimeline] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Transit':
        return '#FFD600';
      case 'Out for Delivery':
        return '#4CAF50';
      case 'Completed':
      case 'Delivered':
        return '#2196F3';
      case 'Arriving':
        return '#FF9800';
      default:
        return '#FFD600';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Bus':
        return <MaterialCommunityIcons name="bus" size={24} color="#0a2342" />;
      case 'Parcel':
        return <MaterialIcons name="local-shipping" size={24} color="#0a2342" />;
      case 'Car Pool':
        return <FontAwesome5 name="car-side" size={24} color="#0a2342" />;
      default:
        return <MaterialIcons name="location-on" size={24} color="#0a2342" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Departed':
      case 'Picked Up':
        return <MaterialIcons name="play-arrow" size={16} color="#4CAF50" />;
      case 'In Transit':
        return <MaterialIcons name="directions-bus" size={16} color="#FFD600" />;
      case 'Arrived':
        return <MaterialIcons name="location-on" size={16} color="#2196F3" />;
      case 'Out for Delivery':
        return <MaterialIcons name="local-shipping" size={16} color="#4CAF50" />;
      case 'Arriving':
        return <MaterialIcons name="schedule" size={16} color="#FF9800" />;
      case 'Delivered':
      case 'Completed':
        return <MaterialIcons name="check-circle" size={16} color="#4CAF50" />;
      default:
        return <MaterialIcons name="info" size={16} color="#666" />;
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Tracking</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialIcons name="notifications" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <MaterialIcons name="search" size={22} color="#0a2342" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.searchInput}
              placeholder="Enter tracking number"
              placeholderTextColor="#0a2342"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.searchButton}>
              <MaterialIcons name="track-changes" size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialIcons name="local-shipping" size={32} color="#FFD600" />
            <Text style={styles.statNumber}>{trackingData.activeTrackings.length}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="check-circle" size={32} color="#4CAF50" />
            <Text style={styles.statNumber}>{trackingData.recentTrackings.length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="schedule" size={32} color="#2196F3" />
            <Text style={styles.statNumber}>2.5h</Text>
            <Text style={styles.statLabel}>Avg ETA</Text>
          </View>
        </View>

        {/* Active Trackings */}
        <Text style={styles.sectionLabel}>Active Trackings</Text>
        
        {trackingData.activeTrackings.map((tracking) => (
          <View key={tracking.id} style={styles.trackingCard}>
            <View style={styles.trackingHeader}>
              <View style={styles.trackingTypeContainer}>
                {getTypeIcon(tracking.type)}
                <Text style={styles.trackingType}>{tracking.type}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(tracking.status) }]}>
                <Text style={styles.statusText}>{tracking.status}</Text>
              </View>
            </View>

            <Text style={styles.trackingNumber}>#{tracking.trackingNumber}</Text>
            <Text style={styles.routeText}>{tracking.route}</Text>
            
            <View style={styles.locationContainer}>
              <MaterialIcons name="location-on" size={16} color="#FFD600" />
              <Text style={styles.locationText}>{tracking.currentLocation}</Text>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${tracking.progress}%`, backgroundColor: getStatusColor(tracking.status) }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>{tracking.progress}% Complete</Text>
            </View>

            <View style={styles.etaContainer}>
              <MaterialIcons name="schedule" size={16} color="#FFD600" />
              <Text style={styles.etaText}>ETA: {tracking.estimatedArrival}</Text>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => {
                  setSelectedTracking(tracking.id);
                  setShowTimeline(!showTimeline);
                }}
              >
                <MaterialIcons name="timeline" size={16} color="white" />
                <Text style={styles.actionButtonText}>Timeline</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <MaterialIcons name="phone" size={16} color="white" />
                <Text style={styles.actionButtonText}>Call</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <MaterialIcons name="share" size={16} color="white" />
                <Text style={styles.actionButtonText}>Share</Text>
              </TouchableOpacity>
            </View>

            {showTimeline && selectedTracking === tracking.id && (
              <View style={styles.timelineContainer}>
                <Text style={styles.timelineTitle}>Tracking Timeline</Text>
                {tracking.timeline.map((item, index) => (
                  <View key={index} style={styles.timelineItem}>
                    <View style={styles.timelineIcon}>
                      {getStatusIcon(item.status)}
                    </View>
                    <View style={styles.timelineContent}>
                      <Text style={styles.timelineStatus}>{item.status}</Text>
                      <Text style={styles.timelineLocation}>{item.location}</Text>
                      <Text style={styles.timelineTime}>{item.time}</Text>
                    </View>
                    <View style={[
                      styles.timelineLine,
                      index === tracking.timeline.length - 1 && styles.timelineLineLast
                    ]} />
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        {/* Recent Trackings */}
        <View style={styles.recentContainer}>
          <View style={styles.recentHeader}>
            <Text style={styles.sectionLabel}>Recent Trackings</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {trackingData.recentTrackings.map((tracking) => (
            <View key={tracking.id} style={styles.recentCard}>
              <View style={styles.recentLeft}>
                <View style={styles.recentIcon}>
                  {getTypeIcon(tracking.type)}
                </View>
                <View style={styles.recentDetails}>
                  <Text style={styles.recentNumber}>#{tracking.trackingNumber}</Text>
                  <Text style={styles.recentRoute}>{tracking.route}</Text>
                  <Text style={styles.recentDate}>{tracking.completedDate}</Text>
                </View>
              </View>
              <View style={styles.recentRight}>
                <View style={[styles.recentStatus, { backgroundColor: '#4CAF50' }]}>
                  <Text style={styles.recentStatusText}>{tracking.status}</Text>
                </View>
                <TouchableOpacity style={styles.recentButton}>
                  <Text style={styles.recentButtonText}>Track Again</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="history" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Track History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="notifications" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Alerts</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="support-agent" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="refresh" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Navbar active="Tracking" />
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
  notificationButton: {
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
  searchContainer: {
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    marginHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0a2342',
  },
  searchButton: {
    backgroundColor: '#0a2342',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a2342',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
    marginLeft: 20,
    fontWeight: '600',
  },
  trackingCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  trackingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  trackingTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackingType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a2342',
    marginLeft: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0a2342',
  },
  trackingNumber: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  routeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'right',
  },
  etaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  etaText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  actionButton: {
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actionButtonText: {
    color: '#0a2342',
    fontWeight: '600',
    marginLeft: 4,
    fontSize: 12,
  },
  timelineContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 16,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    position: 'relative',
  },
  timelineIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineStatus: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a2342',
    marginBottom: 2,
  },
  timelineLocation: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  timelineTime: {
    fontSize: 12,
    color: '#999',
  },
  timelineLine: {
    position: 'absolute',
    left: 15,
    top: 32,
    width: 2,
    height: 20,
    backgroundColor: '#f0f0f0',
  },
  timelineLineLast: {
    display: 'none',
  },
  recentContainer: {
    marginBottom: 24,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  viewAllText: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '600',
  },
  recentCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  recentIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  recentDetails: {
    flex: 1,
  },
  recentNumber: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  recentRoute: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a2342',
    marginBottom: 2,
  },
  recentDate: {
    fontSize: 12,
    color: '#999',
  },
  recentRight: {
    alignItems: 'flex-end',
  },
  recentStatus: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginBottom: 8,
  },
  recentStatusText: {
    fontSize: 10,
    color: 'white',
    fontWeight: '600',
  },
  recentButton: {
    backgroundColor: '#FFD600',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  recentButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0a2342',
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

export default Tracking;
