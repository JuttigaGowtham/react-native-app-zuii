import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

const autos = [
  { id: 1, price: 600, latitude: 13.0827, longitude: 80.2707 },
  { id: 2, price: 650, latitude: 13.0927, longitude: 80.2807 },
  { id: 3, price: 700, latitude: 13.1027, longitude: 80.2907 },
];

const SelectAutoVechile = () => {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [selectedAuto, setSelectedAuto] = useState<{ id: number; price: number; latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    (async () => {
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
            {autos.map(auto => (
              <Marker
                key={auto.id}
                coordinate={{ latitude: auto.latitude, longitude: auto.longitude }}
                onPress={() => setSelectedAuto(auto)}
              >
                <View style={styles.autoMarker}>
                  <MaterialIcons name="commute" size={28} color="#FFD600" />
                </View>
              </Marker>
            ))}
          </MapView>
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 50, color: 'white' }}>Loading map...</Text>
        )}
      </View>

      {/* Auto Card */}
      <View style={styles.autoCardModern}>
        <View style={styles.autoCardLeft}>
          <MaterialIcons name="commute" size={48} color="#FFD600" />
        </View>
        <View style={styles.autoCardCenter}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.autoTitle}>Auto</Text>
            <MaterialIcons name="person" size={18} color="#222" style={{ marginLeft: 6, marginRight: 2 }} />
            <Text style={styles.autoSeats}>3</Text>
          </View>
          <Text style={styles.autoSubtitle}>Hassle-free Auto rides</Text>
        </View>
        <View style={styles.autoCardRight}>
          <Text style={styles.autoPrice}>₹{selectedAuto ? selectedAuto.price : autos[0].price}</Text>
        </View>
      </View>

      {/* Booking Info Text */}
      <View style={styles.bookingInfoContainer}>
        <Text style={styles.bookingInfoText}>
          After booking, your auto will be assigned and you can track its arrival in real time. Please be ready at your pickup location.
        </Text>
      </View>

      {/* Book Auto Button */}
      <TouchableOpacity
        style={styles.floatingBookBtnXLarge}
        onPress={() => router.push('/driverauto')}
      >
        <Text style={styles.floatingBookText}>Book Auto</Text>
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
  autoMarker: {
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
  autoCardModern: {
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
  autoCardLeft: {
    marginRight: 12,
  },
  autoCardCenter: {
    flex: 1,
    justifyContent: 'center',
  },
  autoTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#222',
  },
  autoSeats: {
    fontSize: 14,
    color: '#222',
    marginLeft: 2,
    marginRight: 8,
  },
  autoSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  autoCardRight: {
    marginLeft: 12,
  },
  autoPrice: {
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

export default SelectAutoVechile;
