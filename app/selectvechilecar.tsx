import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const cars = [
  {
    id: 1,
    carName: 'Swift Dzire',
    carNumber: 'TN-01-AB-1234',
    carType: 'Sedan',
    fuelType: 'Petrol',
    transmission: 'Manual',
    seats: 4,
    driverName: 'Rahul Kumar',
    driverRating: 4.8,
    totalRides: 1247,
    driverImage: '👨‍💼',
    carImage: '🚗',
    from: 'Chennai',
    to: 'Bangalore',
    departure: '08:00 AM',
    arrival: '02:00 PM',
    duration: '6h',
    price: 1200,
    pickupLocation: 'Anna Nagar, Chennai',
    dropLocation: 'Koramangala, Bangalore',
    amenities: ['AC', 'Music', 'Charging'],
    verified: true,
  },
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
  },
];

const SelectVechileCar = () => {
  const [selectedCar, setSelectedCar] = useState<number | null>(null);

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
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerRow}>
          <MaterialIcons name="directions-car" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Select Car</Text>
        </View>

        {/* Journey Summary */}
        <View style={styles.journeyCard}>
          <View style={styles.journeyHeader}>
            <MaterialIcons name="swap-horiz" size={20} color="#FFD600" />
            <Text style={styles.journeyRoute}>Chennai → Bangalore</Text>
            <Text style={styles.journeyDate}>25 Dec 2024</Text>
          </View>
          <View style={styles.journeyStats}>
            <View style={styles.statItem}>
              <MaterialIcons name="schedule" size={16} color="#2196F3" />
              <Text style={styles.statText}>6h journey</Text>
            </View>
            <View style={styles.statItem}>
              <MaterialIcons name="people" size={16} color="#4CAF50" />
              <Text style={styles.statText}>8 cars available</Text>
            </View>
          </View>
        </View>

        {/* Car List */}
        {cars.map((car) => (
          <View key={car.id} style={styles.carCard}>
            {/* Car Header */}
            <View style={styles.carHeader}>
              <View style={styles.carInfo}>
                <Text style={styles.carEmoji}>{car.carImage}</Text>
                <View style={styles.carDetails}>
                  <Text style={styles.carName}>{car.carName}</Text>
                  <Text style={styles.carNumber}>{car.carNumber}</Text>
                  <View style={styles.carSpecs}>
                    <Text style={styles.carSpec}>{car.carType}</Text>
                    <Text style={styles.carSpec}>•</Text>
                    <Text style={styles.carSpec}>{car.fuelType}</Text>
                    <Text style={styles.carSpec}>•</Text>
                    <Text style={styles.carSpec}>{car.transmission}</Text>
                    <Text style={styles.carSpec}>•</Text>
                    <Text style={styles.carSpec}>{car.seats} seats</Text>
                  </View>
                </View>
              </View>
              {car.verified && (
                <View style={styles.verifiedBadge}>
                  <MaterialIcons name="verified" size={16} color="white" />
                  <Text style={styles.verifiedText}>Verified</Text>
                </View>
              )}
            </View>

            {/* Driver Info */}
            <View style={styles.driverSection}>
              <View style={styles.driverInfo}>
                <Text style={styles.driverEmoji}>{car.driverImage}</Text>
                <View style={styles.driverDetails}>
                  <Text style={styles.driverName}>{car.driverName}</Text>
                  <View style={styles.ratingRow}>
                    {renderStars(car.driverRating)}
                    <Text style={styles.ratingText}>{car.driverRating}</Text>
                    <Text style={styles.ridesText}>({car.totalRides} rides)</Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Journey Details */}
            <View style={styles.journeyDetails}>
              <View style={styles.timeRow}>
                <View style={styles.timeItem}>
                  <MaterialIcons name="schedule" size={16} color="#FFD600" />
                  <Text style={styles.timeText}>{car.departure}</Text>
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>{car.duration}</Text>
                </View>
                <View style={styles.timeItem}>
                  <MaterialIcons name="schedule" size={16} color="#FF9800" />
                  <Text style={styles.timeText}>{car.arrival}</Text>
                </View>
              </View>
              
              <View style={styles.locationRow}>
                <View style={styles.locationItem}>
                  <MaterialIcons name="my-location" size={16} color="#2196F3" />
                  <Text style={styles.locationText}>{car.pickupLocation}</Text>
                </View>
                <View style={styles.locationItem}>
                  <MaterialIcons name="location-on" size={16} color="#FF9800" />
                  <Text style={styles.locationText}>{car.dropLocation}</Text>
                </View>
              </View>
            </View>

            {/* Amenities */}
            <View style={styles.amenitiesRow}>
              {car.amenities.map((amenity, idx) => (
                <View key={idx} style={styles.amenityBadge}>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </View>

            {/* Price and Book */}
            <View style={styles.priceSection}>
              <View style={styles.priceInfo}>
                <Text style={styles.priceLabel}>Price per seat</Text>
                <Text style={styles.priceValue}>₹{car.price}</Text>
              </View>
              <TouchableOpacity 
                style={styles.bookBtn}
                onPress={() => router.push('/payment')}
              >
                <MaterialIcons name="event-seat" size={20} color="#0a2342" />
                <Text style={styles.bookText}>Book Car Pooling</Text>
              </TouchableOpacity>
            </View>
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
    fontSize: 18,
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
});

export default SelectVechileCar;
