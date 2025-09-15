import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';

const buses = [
  {
    name: 'Red Express',
    type: 'Sleeper',
    ac: true,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '08:00 PM',
    arr: '05:00 AM',
    cost: 850,
  },
  {
    name: 'Blue Travels',
    type: 'Seater',
    ac: false,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '09:30 PM',
    arr: '06:00 AM',
    cost: 650,
  },
  {
    name: 'GreenLine',
    type: 'Sleeper',
    ac: true,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '10:00 PM',
    arr: '07:00 AM',
    cost: 900,
  },
  {
    name: 'Orange Tours',
    type: 'Seater',
    ac: false,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '07:00 PM',
    arr: '04:00 AM',
    cost: 700,
  },
  {
    name: 'Silver Wheels',
    type: 'Sleeper',
    ac: true,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '11:00 PM',
    arr: '08:00 AM',
    cost: 950,
  },
  {
    name: 'Classic Travels',
    type: 'Seater',
    ac: false,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '06:30 PM',
    arr: '03:30 AM',
    cost: 600,
  },
  {
    name: 'Royal Bus',
    type: 'Sleeper',
    ac: true,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '09:00 PM',
    arr: '06:00 AM',
    cost: 1000,
  },
  {
    name: 'FastTrack',
    type: 'Seater',
    ac: false,
    from: 'Chennai',
    to: 'Bangalore',
    dep: '05:30 PM',
    arr: '02:30 AM',
    cost: 580,
  },
];

const SelectVechileBus = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <MaterialIcons name="directions-bus" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Select Bus</Text>
        </View>
        {/* Bus List */}
        {buses.map((bus, idx) => (
          <View key={idx} style={styles.busCard}>
            <View style={styles.busHeaderRow}>
              <FontAwesome5 name="bus" size={22} color="#0a2342" style={{ marginRight: 8 }} />
              <Text style={styles.busName}>{bus.name}</Text>
              <View style={[styles.badge, { backgroundColor: bus.ac ? '#2196F3' : '#FF9800' }] }>
                <Text style={styles.badgeText}>{bus.ac ? 'AC' : 'Non-AC'}</Text>
              </View>
              <View style={styles.typeBadge}><Text style={styles.typeBadgeText}>{bus.type}</Text></View>
            </View>
            <View style={styles.busInfoRow}>
              <Ionicons name="swap-horizontal" size={18} color="#FFD600" style={{ marginRight: 6 }} />
              <Text style={styles.busRoute}>{bus.from} → {bus.to}</Text>
            </View>
            <View style={styles.busInfoRow}>
              <MaterialIcons name="schedule" size={18} color="#2196F3" style={{ marginRight: 6 }} />
              <Text style={styles.busTime}>{bus.dep} - {bus.arr}</Text>
            </View>
            <View style={styles.busInfoRow}>
              <MaterialIcons name="attach-money" size={18} color="#FFD600" style={{ marginRight: 6 }} />
              <Text style={styles.busCost}>₹{bus.cost}</Text>
            </View>
            <TouchableOpacity 
              style={styles.selectSeatBtn}
              onPress={() => router.push('/selectseatbus')}
            >
              <MaterialIcons name="event-seat" size={20} color="#0a2342" />
              <Text style={styles.selectSeatText}>Select Seat</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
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
  busCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  busHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  busName: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    marginRight: 10,
  },
  badge: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 8,
  },
  badgeText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  typeBadge: {
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  typeBadgeText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 13,
  },
  busInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  busRoute: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: '600',
  },
  busTime: {
    color: '#2196F3',
    fontSize: 15,
    fontWeight: '600',
  },
  busCost: {
    color: '#FFD600',
    fontSize: 18,
    fontWeight: 'bold',
  },
  selectSeatBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 12,
    justifyContent: 'center',
    marginTop: 14,
  },
  selectSeatText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});

export default SelectVechileBus;
