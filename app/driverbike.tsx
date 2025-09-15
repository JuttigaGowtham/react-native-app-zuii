import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const driver = {
  name: 'Arun Kumar',
  rating: 4.8,
  bike: 'Honda Activa 6G',
  bikeNumber: 'TN-01-AB-1234',
  phone: '9876543210',
  color: 'Blue',
  latitude: 13.085,
  longitude: 80.265,
  destLatitude: 13.0827,
  destLongitude: 80.2707,
  eta: '4 min',
  otp: '1234',
};

const DriverBike = () => {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    setLocation({ latitude: driver.latitude, longitude: driver.longitude });
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342', padding: 16 }}>
      {/* Driver Card */}
      <View style={styles.driverCard}>
        <View style={styles.driverLeft}>
          <MaterialIcons name="two-wheeler" size={44} color="#FFD600" />
        </View>
        <View style={styles.driverCenter}>
          <Text style={styles.driverName}>{driver.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
            <MaterialIcons name="star" size={16} color="#FFD600" />
            <Text style={styles.driverRating}>{driver.rating}</Text>
            <Text style={styles.bikeNumber}>{driver.bikeNumber}</Text>
          </View>
        </View>
      </View>

      {/* Map */}
      <View style={styles.mapCard}>
        {location ? (
          <MapView
            style={styles.mapXLarge}
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            showsUserLocation={true}
          >
            <Marker
              coordinate={{ latitude: driver.latitude, longitude: driver.longitude }}
              title="Your Bike"
            >
              <View style={styles.bikeMarker}>
                <MaterialIcons name="two-wheeler" size={28} color="#FFD600" />
              </View>
            </Marker>
            <Marker
              coordinate={{ latitude: driver.destLatitude, longitude: driver.destLongitude }}
              title="Destination"
            >
              <View style={styles.destMarker}>
                <MaterialIcons name="location-on" size={28} color="#2196F3" />
              </View>
            </Marker>
            <Polyline
              coordinates={[
                { latitude: driver.latitude, longitude: driver.longitude },
                { latitude: driver.destLatitude, longitude: driver.destLongitude },
              ]}
              strokeColor="#2196F3"
              strokeWidth={3}
            />
          </MapView>
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 50, color: 'white' }}>Loading map...</Text>
        )}
      </View>

      {/* ETA and OTP */}
      <View style={styles.infoRow}>
        <View style={styles.etaBox}>
          <MaterialIcons name="schedule" size={20} color="#FFD600" />
          <Text style={styles.etaText}>Arriving in {driver.eta}</Text>
        </View>
        <View style={styles.otpBox}>
          <Text style={styles.otpLabel}>OTP</Text>
          <Text style={styles.otpValue}>{driver.otp}</Text>
        </View>
      </View>

      {/* Proceed to Payment Button */}
      <TouchableOpacity
        style={styles.floatingBookBtnXLarge}
        onPress={() => router.push('/payment')}
      >
        <Text style={styles.floatingBookText}>Proceed to Payment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  driverLeft: {
    marginRight: 14,
  },
  driverCenter: {
    flex: 1,
  },
  driverName: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#0a2342',
  },
  driverRating: {
    fontSize: 15,
    color: '#0a2342',
    fontWeight: 'bold',
    marginLeft: 4,
    marginRight: 12,
  },
  bikeNumber: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  mapCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 8,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  mapXLarge: {
    width: '100%',
    height: 320,
    borderRadius: 12,
  },
  bikeMarker: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFD600',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  destMarker: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  etaBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbe6',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  etaText: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  otpBox: {
    backgroundColor: '#FFD600',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  otpLabel: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 2,
  },
  otpValue: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 22,
    letterSpacing: 2,
  },
  floatingBookBtnXLarge: {
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 80,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  floatingBookText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default DriverBike;
