import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, FontAwesome5, Ionicons, Entypo } from '@expo/vector-icons';

const recentSearches = [
  { from: 'Chennai', to: 'Bangalore', date: '2024-06-10' },
  { from: 'Hyderabad', to: 'Pune', date: '2024-06-12' },
];

const popularRoutesGroups = [
  {
    title: 'Popular in South',
    icon: <MaterialIcons name="south" size={20} color="#FFD600" style={{ marginRight: 8 }} />,
    routes: [
      { from: 'Chennai', to: 'Bangalore' },
      { from: 'Hyderabad', to: 'Vijayawada' },
      { from: 'Bangalore', to: 'Coimbatore' },
      { from: 'Chennai', to: 'Madurai' },
    ],
  },
  {
    title: 'Popular in North',
    icon: <MaterialIcons name="north" size={20} color="#4CAF50" style={{ marginRight: 8 }} />,
    routes: [
      { from: 'Delhi', to: 'Agra' },
      { from: 'Delhi', to: 'Jaipur' },
      { from: 'Lucknow', to: 'Kanpur' },
      { from: 'Chandigarh', to: 'Manali' },
    ],
  },
  {
    title: 'Popular in West',
    icon: <MaterialIcons name="west" size={20} color="#2196F3" style={{ marginRight: 8 }} />,
    routes: [
      { from: 'Mumbai', to: 'Goa' },
      { from: 'Pune', to: 'Shirdi' },
      { from: 'Ahmedabad', to: 'Surat' },
      { from: 'Mumbai', to: 'Pune' },
    ],
  },
];

const Search = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Ionicons name="search" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Search Buses</Text>
        </View>
        {/* Input Fields */}
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}><MaterialIcons name="my-location" size={18} color="#FFD600" /> From Location</Text>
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
          <Text style={styles.inputLabel}><Entypo name="location" size={18} color="#FFD600" /> To Location</Text>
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
          <Text style={styles.inputLabel}><MaterialIcons name="date-range" size={18} color="#FFD600" /> Date of Journey</Text>
          <View style={styles.inputRow}>
            <MaterialIcons name="date-range" size={22} color="#FFD600" style={{ marginRight: 8 }} />
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#0a2342"
              value={date}
              onChangeText={setDate}
            />
          </View>
        </View>
        {/* Map and Search Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.mapButton}>
            <FontAwesome5 name="map-marked-alt" size={20} color="#0a2342" />
            <Text style={styles.mapButtonText}>Map</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="bus" size={20} color="#FFD600" style={{ marginRight: 6 }} />
            <Text style={styles.searchButtonText}>Search for Buses</Text>
          </TouchableOpacity>
        </View>
        {/* Recent Searches - Card Style */}
        <Text style={styles.sectionLabel}><MaterialIcons name="history" size={18} color="#FFD600" /> Recent Searches</Text>
        <View style={styles.popularRoutesContainer}>
          <View style={[styles.popularCard, { borderLeftColor: '#FFD600', borderLeftWidth: 5 }] }>
            {recentSearches.map((item, idx) => (
              <View key={idx} style={styles.popularRouteRow}>
                <Ionicons name="bus" size={18} color="#0a2342" style={{ marginRight: 8 }} />
                <Text style={styles.listText}>{item.from} → {item.to}</Text>
                <Text style={styles.listDate}>{item.date}</Text>
              </View>
            ))}
          </View>
        </View>
        {/* Popular Routes - Grouped Cards */}
        <Text style={styles.sectionLabel}><MaterialIcons name="star" size={18} color="#FFD600" /> Popular Routes</Text>
        <View style={styles.popularRoutesContainer}>
          {popularRoutesGroups.map((group, idx) => (
            <View key={group.title} style={[styles.popularCard, { borderLeftColor: idx === 0 ? '#FFD600' : idx === 1 ? '#4CAF50' : '#2196F3', borderLeftWidth: 5 }] }>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                {group.icon}
                <Text style={styles.popularCardTitle}>{group.title}</Text>
              </View>
              {group.routes.map((route, rIdx) => (
                <View key={rIdx} style={styles.popularRouteRow}>
                  <Ionicons name="bus" size={18} color="#0a2342" style={{ marginRight: 8 }} />
                  <Text style={styles.listText}>{route.from} → {route.to}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
      <Navbar active="Search" />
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginRight: 8,
  },
  mapButtonText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  searchButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#0a2342',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
    marginLeft: 8,
    borderWidth: 2,
    borderColor: '#FFD600',
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#FFD600',
    fontWeight: 'bold',
    fontSize: 16,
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
  listText: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
  },
  listDate: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  popularRoutesContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  popularCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 5,
  },
  popularCardTitle: {
    color: '#0a2342',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 0,
  },
  popularRouteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
});

export default Search;
