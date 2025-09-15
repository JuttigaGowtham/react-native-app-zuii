import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const bikes = [
  {
    id: 1,
    price: 800,
    latitude: 13.0827,
    longitude: 80.2707,
  },
  {
    id: 2,
    price: 850,
    latitude: 13.0927,
    longitude: 80.2807,
  },
  {
    id: 3,
    price: 900,
    latitude: 13.1027,
    longitude: 80.2907,
  },
];

const SelectBike = () => {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [selectedBike, setSelectedBike] = useState<{ id: number; price: number; latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    (async () => {
      // For demo, use static location. Replace with real geolocation if needed.
      setLocation({ latitude: 13.0827, longitude: 80.2707 });
    })();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342', padding: 16 }}>
      {/* Map Card */}
      <View style={styles.card}>
        {location ? (
          <MapView
            style={styles.mapXLarge}
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
            showsUserLocation={true}
          >
            {bikes.map(bike => (
              <Marker
                key={bike.id}
                coordinate={{ latitude: bike.latitude, longitude: bike.longitude }}
                onPress={() => setSelectedBike(bike)}
              >
                <View style={styles.bikeMarker}>
                  <MaterialIcons name="two-wheeler" size={28} color="#FFD600" />
                </View>
              </Marker>
            ))}
          </MapView>
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 50, color: 'white' }}>Loading map...</Text>
        )}
      </View>

      {/* Bike Card */}
      <View style={styles.bikeCardModern}>
        <View style={styles.bikeCardLeft}>
          <MaterialIcons name="two-wheeler" size={48} color="#FFD600" />
        </View>
        <View style={styles.bikeCardCenter}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.bikeTitle}>Bike</Text>
            <MaterialIcons name="person" size={18} color="#222" style={{ marginLeft: 6, marginRight: 2 }} />
            <Text style={styles.bikeSeats}>1</Text>
          </View>
          <Text style={styles.bikeSubtitle}>Quick and affordable bike rides</Text>
        </View>
        <View style={styles.bikeCardRight}>
          <Text style={styles.bikePrice}>₹{selectedBike ? selectedBike.price : bikes[0].price}</Text>
        </View>
      </View>

      {/* Booking Info Text */}
      <View style={styles.bookingInfoContainer}>
        <Text style={styles.bookingInfoText}>
          After booking, your rider will be assigned and you can track their arrival in real time. Please be ready at your pickup location.
        </Text>
      </View>

      {/* Book Bike Button */}
      <TouchableOpacity
        style={styles.floatingBookBtnXLarge}
        onPress={() => router.push('/driverbike')}
      >
        <Text style={styles.floatingBookText}>Book Bike</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  mapXLarge: {
    width: '100%',
    height: 420,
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
  bikeCardModern: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#b0b8c1',
    borderRadius: 12,
    padding: 12,
    marginTop: 18,
    marginBottom: 8,
    backgroundColor: 'white',
  },
  bikeCardLeft: {
    marginRight: 12,
  },
  bikeCardCenter: {
    flex: 1,
    justifyContent: 'center',
  },
  bikeTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  bikeSeats: {
    fontSize: 14,
    color: '#222',
    marginLeft: 2,
    marginRight: 8,
  },
  bikeSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  bikeCardRight: {
    marginLeft: 12,
  },
  bikePrice: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#222',
  },
  bookingInfoContainer: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  bookingInfoText: {
    color: 'white',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  floatingBookBtnXLarge: {
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 120,
    alignItems: 'center',
    marginTop: 16,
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

export default SelectBike;
