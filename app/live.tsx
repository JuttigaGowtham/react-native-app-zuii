import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const liveTrips = [
  {
    id: 1,
    type: 'Bus',
    route: 'Bangalore → Chennai',
    status: 'In Transit',
    currentLocation: 'Near Salem',
    estimatedArrival: '2:30 PM',
    progress: 65,
    vehicleNumber: 'KA-01-AB-1234',
    driverName: 'Rajesh Kumar',
    phone: '+91 98765 43210'
  },
  {
    id: 2,
    type: 'Parcel',
    route: 'Mumbai → Delhi',
    status: 'Out for Delivery',
    currentLocation: 'Near Gurgaon',
    estimatedArrival: '4:15 PM',
    progress: 85,
    trackingNumber: 'TRK123456789',
    courierName: 'Amit Singh',
    phone: '+91 98765 43211'
  },
  {
    id: 3,
    type: 'Car Pool',
    route: 'Hyderabad → Bangalore',
    status: 'On the Way',
    currentLocation: 'Near Anantapur',
    estimatedArrival: '6:45 PM',
    progress: 40,
    driverName: 'Priya Sharma',
    phone: '+91 98765 43212'
  }
];

const Live = () => {
  const router = useRouter();
  const [selectedTrip, setSelectedTrip] = useState(1);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Transit':
        return '#FFD600';
      case 'Out for Delivery':
        return '#4CAF50';
      case 'On the Way':
        return '#2196F3';
      default:
        return '#FFD600';
    }
  };

  const getTripIcon = (type: string) => {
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

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Live Tracking</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialIcons name="notifications" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialIcons name="directions-bus" size={32} color="#FFD600" />
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Active Trips</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="schedule" size={32} color="#FFD600" />
            <Text style={styles.statNumber}>2.5h</Text>
            <Text style={styles.statLabel}>Avg ETA</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="location-on" size={32} color="#FFD600" />
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>On Time</Text>
          </View>
        </View>

        {/* Live Trips Section */}
        <Text style={styles.sectionLabel}>Your Live Trips</Text>
        
        {liveTrips.map((trip) => (
          <TouchableOpacity
            key={trip.id}
            style={[
              styles.tripCard,
              selectedTrip === trip.id && styles.selectedTripCard
            ]}
            onPress={() => setSelectedTrip(trip.id)}
          >
            <View style={styles.tripHeader}>
              <View style={styles.tripTypeContainer}>
                {getTripIcon(trip.type)}
                <Text style={styles.tripType}>{trip.type}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(trip.status) }]}>
                <Text style={styles.statusText}>{trip.status}</Text>
              </View>
            </View>

            <Text style={styles.routeText}>{trip.route}</Text>
            
            <View style={styles.locationContainer}>
              <MaterialIcons name="location-on" size={16} color="#FFD600" />
              <Text style={styles.locationText}>{trip.currentLocation}</Text>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${trip.progress}%`, backgroundColor: getStatusColor(trip.status) }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>{trip.progress}% Complete</Text>
            </View>

            <View style={styles.etaContainer}>
              <MaterialIcons name="schedule" size={16} color="#FFD600" />
              <Text style={styles.etaText}>ETA: {trip.estimatedArrival}</Text>
            </View>

            {selectedTrip === trip.id && (
              <View style={styles.detailsContainer}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>
                    {trip.type === 'Parcel' ? 'Tracking No:' : 'Vehicle No:'}
                  </Text>
                  <Text style={styles.detailValue}>
                    {trip.type === 'Parcel' ? trip.trackingNumber : trip.vehicleNumber}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>
                    {trip.type === 'Parcel' ? 'Courier:' : 'Driver:'}
                  </Text>
                  <Text style={styles.detailValue}>{trip.driverName}</Text>
                </View>
                <TouchableOpacity style={styles.callButton}>
                  <MaterialIcons name="phone" size={16} color="white" />
                  <Text style={styles.callButtonText}>Call {trip.type === 'Parcel' ? 'Courier' : 'Driver'}</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="history" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Trip History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="support-agent" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="share" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Share Location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <MaterialIcons name="refresh" size={32} color="#0a2342" />
              <Text style={styles.actionText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Navbar active="Live" />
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
  tripCard: {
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
  selectedTripCard: {
    borderWidth: 2,
    borderColor: '#FFD600',
  },
  tripHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tripTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tripType: {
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
    marginBottom: 12,
  },
  etaText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
  detailsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a2342',
  },
  callButton: {
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginTop: 8,
  },
  callButtonText: {
    color: '#0a2342',
    fontWeight: '600',
    marginLeft: 4,
  },
  quickActionsContainer: {
    marginTop: 12,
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

export default Live;
