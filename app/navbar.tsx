import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Navbar({ active = 'Home' }) {
  const router = useRouter();
  return (
    <View style={styles.container}>
      {/* Home */}
      <TouchableOpacity style={styles.tab} onPress={() => router.replace('/home')}>
        <Ionicons name="home" size={26} color={active === 'Home' ? '#FFD600' : '#0a2342'} />
        <Text style={[styles.label, active === 'Home' && styles.activeLabel]}>Home</Text>
      </TouchableOpacity>
      {/* Search */}
      <TouchableOpacity style={styles.tab} onPress={() => router.replace('/search')}>
        <Ionicons name="search" size={26} color={active === 'Search' ? '#FFD600' : '#0a2342'} />
        <Text style={[styles.label, active === 'Search' && styles.activeLabel]}>Search</Text>
      </TouchableOpacity>
      {/* Bookings (center, floating) */}
      <TouchableOpacity style={styles.centerTab} onPress={() => router.replace('./booking')}>
        <MaterialIcons name="flight-takeoff" size={28} color="#fff" />
        <Text style={styles.centerLabel}>Bookings</Text>
      </TouchableOpacity>
      {/* Support */}
      <TouchableOpacity style={styles.tab} onPress={() => router.replace('./support')}>
        <MaterialCommunityIcons name="headset" size={26} color={active === 'Support' ? '#FFD600' : '#0a2342'} />
        <Text style={[styles.label, active === 'Support' && styles.activeLabel]}>Support</Text>
      </TouchableOpacity>
      {/* Profile */}
      <TouchableOpacity style={styles.tab} onPress={() => router.replace('./profile')}>
        <Ionicons name="person" size={26} color={active === 'Profile' ? '#FFD600' : '#0a2342'} />
        <Text style={[styles.label, active === 'Profile' && styles.activeLabel]}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    height: 70,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  tab: {
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 26,
    color: '#0a2342',
  },
  label: {
    fontSize: 12,
    color: '#0a2342',
    marginTop: 2,
  },
  activeIcon: {
    color: '#FFD600',
  },
  activeLabel: {
    color: '#FFD600',
    fontWeight: 'bold',
  },
  centerTab: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -28,
    backgroundColor: '#0a2342',
    borderRadius: 32,
    width: 64,
    height: 64,
    borderWidth: 4,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  centerIcon: {
    fontSize: 28,
    color: '#fff',
  },
  centerLabel: {
    fontSize: 12,
    color: '#fff',
    marginTop: 2,
    fontWeight: 'bold',
  },
});
