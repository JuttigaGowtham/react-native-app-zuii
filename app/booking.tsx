import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, FontAwesome5, Ionicons, Entypo } from '@expo/vector-icons';

const upcomingTrips = [
  { from: 'Chennai', to: 'Bangalore', date: '2024-06-15', time: '08:00 AM' },
  { from: 'Hyderabad', to: 'Pune', date: '2024-06-20', time: '09:30 PM' },
];

const completedTrips = [
  { from: 'Delhi', to: 'Agra', date: '2024-05-10', time: '07:00 AM' },
];

const cancelledTrips = [
  { from: 'Mumbai', to: 'Goa', date: '2024-05-01', time: '10:00 PM' },
];

const quickActivities = [
  { label: 'Book New Trip', icon: <MaterialIcons name="add-circle" size={28} color="#fff" />, bg: '#FFD600' },
  { label: 'Download Ticket', icon: <FontAwesome5 name="file-download" size={24} color="#fff" />, bg: '#0a2342' },
  { label: 'Rate Trip', icon: <MaterialIcons name="star-rate" size={28} color="#fff" />, bg: '#4CAF50' },
  { label: 'Get Help', icon: <Entypo name="help" size={28} color="#fff" />, bg: '#F44336' },
];

const Booking = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>My Bookings</Text>
        </View>
        {/* Upcoming Trips */}
        <View style={[styles.cardContainer, { marginTop: 8 }]}> 
          <View style={[styles.tripCard, { borderLeftColor: '#FFD600', borderLeftWidth: 6 }]}> 
            <View style={styles.cardTitleRow}>
              <Ionicons name="time" size={22} color="#FFD600" style={styles.cardTitleIcon} />
              <Text style={styles.cardTitleText}>Upcoming Trips</Text>
            </View>
            {upcomingTrips.length === 0 ? (
              <Text style={styles.emptyText}>No upcoming trips</Text>
            ) : (
              upcomingTrips.map((trip, idx) => (
                <View key={idx} style={styles.tripRow}>
                  <View style={styles.tripIconCol}>
                    <MaterialIcons name="directions-bus" size={22} color="#0a2342" />
                  </View>
                  <View style={styles.tripInfoCol}>
                    <Text style={styles.tripText}>{trip.from} → {trip.to}</Text>
                    <Text style={styles.tripSubText}>{trip.date} | {trip.time}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
        {/* Completed Trips */}
        <View style={styles.cardContainer}>
          <View style={[styles.tripCard, { borderLeftColor: '#4CAF50', borderLeftWidth: 6 }]}> 
            <View style={styles.cardTitleRow}>
              <MaterialIcons name="check-circle" size={22} color="#4CAF50" style={styles.cardTitleIcon} />
              <Text style={styles.cardTitleText}>Completed Trips</Text>
            </View>
            {completedTrips.length === 0 ? (
              <Text style={styles.emptyText}>No completed trips</Text>
            ) : (
              completedTrips.map((trip, idx) => (
                <View key={idx} style={styles.tripRow}>
                  <View style={styles.tripIconCol}>
                    <MaterialIcons name="directions-bus" size={22} color="#0a2342" />
                  </View>
                  <View style={styles.tripInfoCol}>
                    <Text style={styles.tripText}>{trip.from} → {trip.to}</Text>
                    <Text style={styles.tripSubText}>{trip.date} | {trip.time}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
        {/* Cancelled Trips */}
        <View style={styles.cardContainer}>
          <View style={[styles.tripCard, { borderLeftColor: '#F44336', borderLeftWidth: 6 }]}> 
            <View style={styles.cardTitleRow}>
              <MaterialIcons name="cancel" size={22} color="#F44336" style={styles.cardTitleIcon} />
              <Text style={styles.cardTitleText}>Cancelled Trips</Text>
            </View>
            {cancelledTrips.length === 0 ? (
              <Text style={styles.emptyText}>No cancelled trips</Text>
            ) : (
              cancelledTrips.map((trip, idx) => (
                <View key={idx} style={styles.tripRow}>
                  <View style={styles.tripIconCol}>
                    <MaterialIcons name="directions-bus" size={22} color="#0a2342" />
                  </View>
                  <View style={styles.tripInfoCol}>
                    <Text style={styles.tripText}>{trip.from} → {trip.to}</Text>
                    <Text style={styles.tripSubText}>{trip.date} | {trip.time}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
        {/* Quick Activities */}
        <Text style={styles.sectionLabel}>Quick Activities</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.quickActivitiesScroll}>
          {quickActivities.map((activity, idx) => (
            <TouchableOpacity key={activity.label} style={[styles.quickActivityBtn, { backgroundColor: activity.bg }]}> 
              {activity.icon}
              <Text style={styles.quickActivityText}>{activity.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>
      <Navbar active="Bookings" />
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  cardContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  tripCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 6,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitleIcon: {
    marginRight: 8,
  },
  cardTitleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tripIconCol: {
    marginRight: 10,
  },
  tripInfoCol: {
    flex: 1,
  },
  tripText: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
  },
  tripSubText: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#0a2342',
    fontSize: 15,
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 8,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
    marginLeft: 20,
    fontWeight: '600',
    marginTop: 8,
  },
  quickActivitiesScroll: {
    paddingLeft: 20,
    paddingRight: 8,
    marginBottom: 24,
    marginTop: 8,
  },
  quickActivityBtn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    width: 110,
    height: 110,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActivityText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },
});

export default Booking;
