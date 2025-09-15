import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const ConfirmBooking = () => {
  const [scaleValue] = useState(new Animated.Value(0));
  const [fadeValue] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeValue, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const bookingDetails = {
    bookingId: 'RB20241225001',
    passengerName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 98765 43210',
    from: 'Chennai',
    to: 'Bangalore',
    date: '25 Dec 2024',
    departure: '08:00 PM',
    arrival: '05:00 AM',
    busName: 'Red Express',
    busType: 'AC Sleeper',
    seats: '12, 13',
    totalAmount: 1750,
  };

  const transactionDetails = {
    transactionId: 'TXN20241225001',
    paymentMethod: 'UPI - Google Pay',
    amount: 1750,
    status: 'Success',
    timestamp: '25 Dec 2024, 02:30 PM',
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Animation */}
        <View style={styles.successContainer}>
          <Animated.View style={[styles.successCircle, { transform: [{ scale: scaleValue }] }]}>
            <MaterialIcons name="check" size={60} color="white" />
          </Animated.View>
          <Animated.View style={{ opacity: fadeValue }}>
            <Text style={styles.successTitle}>Booking Confirmed!</Text>
            <Text style={styles.successSubtitle}>Your tickets have been booked successfully</Text>
          </Animated.View>
        </View>

        {/* Booking ID Card */}
        <View style={styles.bookingIdCard}>
          <View style={styles.bookingIdHeader}>
            <MaterialIcons name="confirmation-number" size={24} color="#FFD600" />
            <Text style={styles.bookingIdTitle}>Booking ID</Text>
          </View>
          <Text style={styles.bookingIdValue}>{bookingDetails.bookingId}</Text>
          <Text style={styles.bookingIdNote}>Please save this for future reference</Text>
        </View>

        {/* Journey Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Journey Details</Text>
          <View style={styles.detailRow}>
            <MaterialIcons name="swap-horiz" size={20} color="#FFD600" />
            <Text style={styles.detailLabel}>Route:</Text>
            <Text style={styles.detailValue}>{bookingDetails.from} → {bookingDetails.to}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="event" size={20} color="#2196F3" />
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{bookingDetails.date}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="schedule" size={20} color="#4CAF50" />
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>{bookingDetails.departure} - {bookingDetails.arrival}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="directions-bus" size={20} color="#FF9800" />
            <Text style={styles.detailLabel}>Bus:</Text>
            <Text style={styles.detailValue}>{bookingDetails.busName} ({bookingDetails.busType})</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="event-seat" size={20} color="#9C27B0" />
            <Text style={styles.detailLabel}>Seats:</Text>
            <Text style={styles.detailValue}>{bookingDetails.seats}</Text>
          </View>
        </View>

        {/* Passenger Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Passenger Details</Text>
          <View style={styles.detailRow}>
            <MaterialIcons name="person" size={20} color="#FFD600" />
            <Text style={styles.detailLabel}>Name:</Text>
            <Text style={styles.detailValue}>{bookingDetails.passengerName}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="email" size={20} color="#2196F3" />
            <Text style={styles.detailLabel}>Email:</Text>
            <Text style={styles.detailValue}>{bookingDetails.email}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="phone" size={20} color="#4CAF50" />
            <Text style={styles.detailLabel}>Phone:</Text>
            <Text style={styles.detailValue}>{bookingDetails.phone}</Text>
          </View>
        </View>

        {/* Transaction Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Transaction Details</Text>
          <View style={styles.detailRow}>
            <MaterialIcons name="receipt" size={20} color="#FFD600" />
            <Text style={styles.detailLabel}>Transaction ID:</Text>
            <Text style={styles.detailValue}>{transactionDetails.transactionId}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="payment" size={20} color="#2196F3" />
            <Text style={styles.detailLabel}>Payment Method:</Text>
            <Text style={styles.detailValue}>{transactionDetails.paymentMethod}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="attach-money" size={20} color="#4CAF50" />
            <Text style={styles.detailLabel}>Amount:</Text>
            <Text style={styles.detailValue}>₹{transactionDetails.amount}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
            <Text style={styles.detailLabel}>Status:</Text>
            <Text style={[styles.detailValue, { color: '#4CAF50', fontWeight: 'bold' }]}>
              {transactionDetails.status}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="access-time" size={20} color="#FF9800" />
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>{transactionDetails.timestamp}</Text>
          </View>
        </View>

        {/* Important Information */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Important Information</Text>
          <View style={styles.infoRow}>
            <MaterialIcons name="info" size={20} color="#2196F3" />
            <Text style={styles.infoText}>Please arrive 30 minutes before departure</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="receipt" size={20} color="#4CAF50" />
            <Text style={styles.infoText}>E-ticket will be sent to your email</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="support-agent" size={20} color="#FF9800" />
            <Text style={styles.infoText}>Contact support for any queries</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.downloadBtn}>
          <MaterialIcons name="download" size={24} color="white" />
          <Text style={styles.downloadText}>Download Ticket</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.homeBtn}
          onPress={() => router.push('/home')}
        >
          <MaterialIcons name="home" size={24} color="#0a2342" />
          <Text style={styles.homeText}>Go to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  successCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  successTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  successSubtitle: {
    color: '#FFD600',
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.9,
  },
  bookingIdCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  bookingIdHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  bookingIdTitle: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  bookingIdValue: {
    color: '#FFD600',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bookingIdNote: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    color: '#0a2342',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    width: 80,
    marginLeft: 10,
  },
  detailValue: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoText: {
    color: '#0a2342',
    fontSize: 15,
    marginLeft: 10,
    flex: 1,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 32,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flex: 1,
    marginRight: 8,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  downloadText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  homeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flex: 1,
    marginLeft: 8,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  homeText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});

export default ConfirmBooking;
