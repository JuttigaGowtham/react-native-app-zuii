import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';

const recentSearches = [
  { from: 'Chennai', to: 'Bangalore', date: '25 Dec 2024' },
  { from: 'Hyderabad', to: 'Chennai', date: '28 Dec 2024' },
];

const popularRoutes = [
  { from: 'Chennai', to: 'Bangalore' },
  { from: 'Chennai', to: 'Hyderabad' },
  { from: 'Bangalore', to: 'Hyderabad' },
  { from: 'Chennai', to: 'Coimbatore' },
];

const SearchLocationCar = () => {
  const [from, setFrom] = useState('Chennai');
  const [to, setTo] = useState('Bangalore');
  const [date, setDate] = useState('25 Dec 2024');

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <FontAwesome5 name="car" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Car Pooling</Text>
        </View>

        {/* Input Card */}
        <View style={styles.inputCard}>
          <View style={styles.inputRow}>
            <MaterialIcons name="my-location" size={22} color="#2196F3" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="From Location"
              placeholderTextColor="#999"
              value={from}
              onChangeText={setFrom}
            />
          </View>
          <TouchableOpacity style={styles.swapBtn} onPress={swapLocations}>
            <MaterialIcons name="swap-vert" size={20} color="#0a2342" />
          </TouchableOpacity>
          <View style={styles.inputRow}>
            <MaterialIcons name="location-on" size={22} color="#FF9800" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="To Location"
              placeholderTextColor="#999"
              value={to}
              onChangeText={setTo}
            />
          </View>
          <View style={styles.inputRow}>
            <MaterialIcons name="event" size={22} color="#4CAF50" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="Date of Journey"
              placeholderTextColor="#999"
              value={date}
              onChangeText={setDate}
            />
          </View>
          <TouchableOpacity style={styles.mapBtn}>
            <MaterialIcons name="map" size={20} color="#0a2342" />
            <Text style={styles.mapBtnText}>Pick from Map</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Searches */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          {recentSearches.map((item, idx) => (
            <View key={idx} style={styles.recentRow}>
              <MaterialIcons name="history" size={18} color="#FFD600" style={{ marginRight: 8 }} />
              <Text style={styles.recentText}>{item.from} → {item.to} | {item.date}</Text>
            </View>
          ))}
        </View>

        {/* Popular Routes */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Popular Routes</Text>
          <View style={styles.popularGrid}>
            {popularRoutes.map((route, idx) => (
              <View key={idx} style={styles.popularCard}>
                <MaterialIcons name="directions-car" size={20} color="#2196F3" style={{ marginBottom: 6 }} />
                <Text style={styles.popularText}>{route.from} → {route.to}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Search Button */}
      <TouchableOpacity 
        style={styles.searchBtn}
        onPress={() => router.push('/selectvechilecar')}
      >
        <MaterialIcons name="search" size={22} color="#0a2342" />
        <Text style={styles.searchText}>Search Car Pools</Text>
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
  inputCard: {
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#0a2342',
    backgroundColor: '#f9f9f9',
  },
  swapBtn: {
    alignSelf: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 20,
    padding: 8,
    marginBottom: 12,
    marginTop: -8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#0a2342',
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
    alignSelf: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    elevation: 2,
  },
  mapBtnText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 8,
  },
  sectionCard: {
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
  sectionTitle: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  recentText: {
    color: '#0a2342',
    fontSize: 15,
  },
  popularGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  popularCard: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  popularText: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  searchBtn: {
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
  searchText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 10,
  },
});

export default SearchLocationCar;
