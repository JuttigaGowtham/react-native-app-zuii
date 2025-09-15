import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ScrollView, Image } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import * as Location from 'expo-location';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const cars = [
  {
    id: 2,
    carName: 'Honda City',
    carNumber: 'TN-02-CD-5678',
    carType: 'Sedan',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    seats: 4,
    driverName: 'Priya Sharma',
    driverRating: 4.9,
    totalRides: 892,
    driverImage: '👩‍💼',
    carImage: '🚙',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '09:30 AM',
    arrival: '03:30 PM',
    duration: '6h',
    price: 1400,
    pickupLocation: 'T Nagar, Chennai',
    dropLocation: 'Indiranagar, Bangalore',
    amenities: ['AC', 'Music', 'Charging', 'WiFi'],
    verified: true,
    latitude: 13.0540,
    longitude: 80.2400,
  },
  {
    id: 3,
    carName: 'Maruti Ertiga',
    carNumber: 'TN-03-EF-9012',
    carType: 'SUV',
    fuelType: 'Petrol',
    transmission: 'Manual',
    seats: 6,
    driverName: 'Amit Patel',
    driverRating: 4.7,
    totalRides: 567,
    driverImage: '👨‍💼',
    carImage: '🚐',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '10:00 AM',
    arrival: '04:00 PM',
    duration: '6h',
    price: 1600,
    pickupLocation: 'Adyar, Chennai',
    dropLocation: 'HSR Layout, Bangalore',
    amenities: ['AC', 'Music'],
    verified: false,
    latitude: 12.9716,
    longitude: 80.2490,
  },
  {
    id: 4,
    carName: 'Toyota Innova',
    carNumber: 'TN-04-GH-3456',
    carType: 'SUV',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    driverName: 'Sneha Reddy',
    driverRating: 4.6,
    totalRides: 423,
    driverImage: '👩‍💼',
    carImage: '🚙',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '11:00 AM',
    arrival: '05:00 PM',
    duration: '6h',
    price: 1800,
    pickupLocation: 'Velachery, Chennai',
    dropLocation: 'Whitefield, Bangalore',
    amenities: ['AC', 'Music', 'Charging', 'WiFi', 'Snacks'],
    verified: true,
    latitude: 12.9350,
    longitude: 80.2200,
  },
  {
    id: 5,
    carName: 'Hyundai i20',
    carNumber: 'TN-05-IJ-7890',
    carType: 'Hatchback',
    fuelType: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    driverName: 'Vikram Singh',
    driverRating: 4.5,
    totalRides: 756,
    driverImage: '👨‍💼',
    carImage: '🚗',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '12:00 PM',
    arrival: '06:00 PM',
    duration: '6h',
    price: 1100,
    pickupLocation: 'Mylapore, Chennai',
    dropLocation: 'JP Nagar, Bangalore',
    amenities: ['AC', 'Music'],
    verified: true,
    latitude: 12.9716,
    longitude: 80.2490,
  },
  {
    id: 6,
    carName: 'Mahindra XUV500',
    carNumber: 'TN-06-KL-2345',
    carType: 'SUV',
    fuelType: 'Diesel',
    transmission: 'Manual',
    seats: 7,
    driverName: 'Anjali Desai',
    driverRating: 4.4,
    totalRides: 334,
    driverImage: '👩‍💼',
    carImage: '🚙',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '01:30 PM',
    arrival: '07:30 PM',
    duration: '6h',
    price: 1700,
    pickupLocation: 'Tambaram, Chennai',
    dropLocation: 'Electronic City, Bangalore',
    amenities: ['AC', 'Music', 'Charging', 'WiFi'],
    verified: false,
    latitude: 12.9350,
    longitude: 80.2490,
  },
  {
    id: 7,
    carName: 'Ford EcoSport',
    carNumber: 'TN-07-MN-6789',
    carType: 'SUV',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    driverName: 'Rajesh Kumar',
    driverRating: 4.3,
    totalRides: 445,
    driverImage: '👨‍💼',
    carImage: '🚙',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '02:00 PM',
    arrival: '08:00 PM',
    duration: '6h',
    price: 1500,
    pickupLocation: 'Chromepet, Chennai',
    dropLocation: 'Marathahalli, Bangalore',
    amenities: ['AC', 'Music', 'Charging'],
    verified: true,
    latitude: 12.9350,
    longitude: 80.2490,
  },
  {
    id: 8,
    carName: 'Tata Nexon',
    carNumber: 'TN-08-OP-0123',
    carType: 'Electric',
    fuelType: 'Electric',
    transmission: 'Automatic',
    seats: 5,
    driverName: 'Meera Iyer',
    driverRating: 4.7,
    totalRides: 289,
    driverImage: '👩‍💼',
    carImage: '🚗',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '03:00 PM',
    arrival: '09:00 PM',
    duration: '6h',
    price: 1300,
    pickupLocation: 'Pallavaram, Chennai',
    dropLocation: 'Bellandur, Bangalore',
    amenities: ['AC', 'Music', 'Charging', 'WiFi', 'Eco-friendly'],
    verified: true,
    latitude: 12.9350,
    longitude: 80.2490,
  },
];

const SelectVechileCar = () => {
  const [location, setLocation] = useState<Location.LocationObjectCoords | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<any>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);
    })();
  }, []);

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <MaterialIcons
          key={i}
          name={i <= rating ? 'star' : 'star-border'}
          size={16}
          color={i <= rating ? '#FFD600' : '#ccc'}
        />
      );
    }
    return stars;
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342', padding: 16 }}>
      {/* Map Card */}
      <View style={styles.card}>
        {errorMsg && <Text style={{ color: 'red', textAlign: 'center' }}>{errorMsg}</Text>}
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
            {cars.map(car => (
              <Marker
                key={car.id}
                coordinate={{ latitude: car.latitude, longitude: car.longitude }}
                onPress={() => setSelectedCar(car)}
              >
                <View style={styles.carMarker}>
                  <MaterialIcons name="directions-car" size={28} color="#FFD600" />
                </View>
                <Callout>
                  <View style={{ alignItems: 'center', minWidth: 120 }}>
                    {/* No car name or price here */}
                  </View>
                </Callout>
              </Marker>
            ))}
          </MapView>
        ) : (
          <Text style={{ textAlign: 'center', marginTop: 50 }}>Loading map...</Text>
        )}
      </View>
      {/* Auto Card */}
      <View style={styles.autoCard}>
        <View style={styles.autoCardLeft}>
          <MaterialIcons name="directions-car" size={48} color="#FFD600" />
        </View>
        <View style={styles.autoCardCenter}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={styles.autoTitle}>Taxi</Text>
            <MaterialIcons name="person" size={18} color="#222" style={{ marginLeft: 6, marginRight: 2 }} />
            <Text style={styles.autoSeats}>4</Text>
          </View>
          <Text style={styles.autoSubtitle}>Affordable car rides</Text>
        </View>
        <View style={styles.autoCardRight}>
          <Text style={styles.autoPrice}>₹374</Text>
        </View>
      </View>
      {/* Booking Info Text */}
      <View style={styles.bookingInfoContainer}>
        <Text style={styles.bookingInfoText}>
          After booking, your driver will be assigned and you can track their arrival in real time. Please be ready at your pickup location.
        </Text>
      </View>
      {/* Book Taxi Button */}
      <TouchableOpacity
        style={styles.floatingBookBtnXLarge}
        onPress={() => router.push('/drivertaxi')}
      >
        <Text style={styles.floatingBookText}>Book Taxi</Text>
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
  journeyCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  journeyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  journeyRoute: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    flex: 1,
  },
  journeyDate: {
    color: '#666',
    fontSize: 14,
  },
  journeyStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: '#0a2342',
    fontSize: 14,
    marginLeft: 4,
  },
  carCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  carHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  carInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  carEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  carDetails: {
    flex: 1,
  },
  carName: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  carNumber: {
    color: '#666',
    fontSize: 14,
    marginBottom: 6,
  },
  carSpecs: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carSpec: {
    color: '#666',
    fontSize: 12,
    marginRight: 4,
  },
  verifiedBadge: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  driverSection: {
    marginBottom: 16,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: '#0a2342',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  ridesText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 4,
  },
  journeyDetails: {
    marginBottom: 16,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: '#0a2342',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  durationBadge: {
    backgroundColor: '#FFD600',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  durationText: {
    color: '#0a2342',
    fontSize: 12,
    fontWeight: 'bold',
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 4,
    flex: 1,
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  amenityBadge: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    marginBottom: 4,
  },
  amenityText: {
    color: '#0a2342',
    fontSize: 12,
    fontWeight: '600',
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceInfo: {
    flex: 1,
  },
  priceLabel: {
    color: '#666',
    fontSize: 12,
  },
  priceValue: {
    color: '#FFD600',
    fontSize: 20,
    fontWeight: 'bold',
  },
  bookBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  bookText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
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
  map: {
    width: '100%',
    height: 220,
    borderRadius: 12,
  },
  mapLarge: {
    width: '100%',
    height: 350,
    borderRadius: 12,
  },
  mapXLarge: {
    width: '100%',
    height: 420,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 8,
  },
  carItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  carMarker: {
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
  carMarkerText: {
    fontSize: 24,
  },
  floatingContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 32,
    alignItems: 'center',
    zIndex: 10,
  },
  selectedCarCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedCarName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2342',
  },
  selectedCarDetails: {
    fontSize: 14,
    color: '#666',
  },
  floatingBookBtn: {
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  floatingBookBtnWide: {
    backgroundColor: '#FFD600',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 80,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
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
  taxiIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    marginBottom: 8,
    gap: 16,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
    gap: 4,
  },
  seatIcon: {
    marginLeft: 8,
  },
  autoCard: {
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
  autoImage: {
    width: 48,
    height: 48,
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
});

export default SelectVechileCar;
