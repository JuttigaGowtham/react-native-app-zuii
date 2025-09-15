import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const recentSearches = [
  { from: 'Chennai', to: 'Bangalore' },
  { from: 'Hyderabad', to: 'Pune' },
  { from: 'Delhi', to: 'Agra' },
];

const SelectLocation = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Ionicons name="location" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Select Location</Text>
        </View>
        {/* From and Destination Inputs */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}><MaterialIcons name="my-location" size={18} color="#FFD600" /> From</Text>
          <View style={styles.inputRow}>
            <MaterialIcons name="location-on" size={22} color="#FFD600" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="Enter starting point"
              placeholderTextColor="#0a2342"
              value={from}
              onChangeText={setFrom}
            />
          </View>
          <Text style={styles.inputLabel}><MaterialIcons name="place" size={18} color="#FFD600" /> Destination</Text>
          <View style={styles.inputRow}>
            <MaterialIcons name="location-on" size={22} color="#FFD600" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="Enter destination"
              placeholderTextColor="#0a2342"
              value={to}
              onChangeText={setTo}
            />
          </View>
          {/* Date of Journey */}
          <Text style={styles.inputLabel}><MaterialIcons name="date-range" size={18} color="#FFD600" /> Date of Journey</Text>
          <View style={styles.inputRow}>
            <MaterialIcons name="date-range" size={22} color="#FFD600" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#0a2342"
              // Add a state for date if you want to control it
            />
          </View>
        </View>
        {/* Map Button */}
        <TouchableOpacity style={styles.mapButton}>
          <FontAwesome5 name="map-marked-alt" size={20} color="#0a2342" />
          <Text style={styles.mapButtonText}>Open Map</Text>
        </TouchableOpacity>
        {/* Recent Searches */}
        <Text style={styles.sectionLabel}><MaterialIcons name="history" size={18} color="#FFD600" /> Recent Searches</Text>
        <View style={styles.recentCard}>
          {recentSearches.map((item, idx) => (
            <TouchableOpacity key={idx} style={styles.recentRow}>
              <Ionicons name="swap-vertical" size={18} color="#2196F3" style={{ marginRight: 8 }} />
              <Text style={styles.recentText}>{item.from} → {item.to}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
      {/* Select Vehicle Button */}
      <TouchableOpacity style={styles.selectVehicleBtn} onPress={() => router.replace('/selectvechilebus')}>
        <MaterialIcons name="directions-bus" size={24} color="#0a2342" />
        <Text style={styles.selectVehicleText}>Select Vehicle</Text>
      </TouchableOpacity>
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
  inputGroup: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  inputLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 4,
    marginTop: 12,
    fontWeight: '600',
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
    height: 44,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#0a2342',
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginBottom: 24,
    justifyContent: 'center',
  },
  mapButtonText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
    marginLeft: 20,
    fontWeight: '600',
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  recentText: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: '600',
  },
  selectVehicleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 32,
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    minWidth: '80%',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  selectVehicleText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 10,
  },
});

export default SelectLocation;
