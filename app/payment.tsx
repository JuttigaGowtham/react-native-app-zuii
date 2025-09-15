import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Image } from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const paymentMethods = [
  {
    id: 'upi',
    name: 'UPI Payment',
    icon: 'account-balance-wallet',
    color: '#2196F3',
    description: 'Pay using UPI apps',
  },
  {
    id: 'card',
    name: 'Credit/Debit Card',
    icon: 'credit-card',
    color: '#FF9800',
    description: 'Visa, Mastercard, RuPay',
  },
  {
    id: 'netbanking',
    name: 'Net Banking',
    icon: 'account-balance',
    color: '#4CAF50',
    description: 'Direct bank transfer',
  },
];

const upiApps = [
  { name: 'Google Pay', color: '#4285F4', image: require('../assets/images/googlepay.png') },
  { name: 'PhonePe', color: '#5F259F', image: require('../assets/images/phonepe.png') },
  { name: 'Paytm', color: '#00BAF2', image: require('../assets/images/paytm.png') },
  { name: 'BHIM', color: '#FF6B35', image: require('../assets/images/bhim.png') },
];

const PaymentPage = () => {
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');

  const totalAmount = 1700; // 2 seats * 850
  const convenienceFee = 50;
  const finalAmount = totalAmount + convenienceFee;

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <MaterialIcons name="payment" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Payment</Text>
        </View>

        {/* Amount Summary */}
        <View style={styles.amountCard}>
          <Text style={styles.amountTitle}>Payment Summary</Text>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Seat Charges (2 seats)</Text>
            <Text style={styles.amountValue}>₹{totalAmount}</Text>
          </View>
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>Convenience Fee</Text>
            <Text style={styles.amountValue}>₹{convenienceFee}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.amountRow}>
            <Text style={styles.finalAmountLabel}>Total Amount</Text>
            <Text style={styles.finalAmountValue}>₹{finalAmount}</Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Choose Payment Method</Text>
          {paymentMethods.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.methodCard,
                selectedMethod === method.id && styles.selectedMethod
              ]}
              onPress={() => setSelectedMethod(method.id)}
            >
              <View style={styles.methodHeader}>
                <MaterialIcons 
                  name={method.icon as any} 
                  size={24} 
                  color={method.color} 
                  style={{ marginRight: 12 }}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.methodName}>{method.name}</Text>
                  <Text style={styles.methodDescription}>{method.description}</Text>
                </View>
                <View style={[
                  styles.radioButton,
                  selectedMethod === method.id && styles.radioButtonSelected
                ]}>
                  {selectedMethod === method.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* UPI Apps Selection */}
        {selectedMethod === 'upi' && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Select UPI App</Text>
            <View style={styles.upiGrid}>
              {upiApps.map((app) => (
                <TouchableOpacity
                  key={app.name}
                  style={[
                    styles.upiAppCard,
                    selectedUpiApp === app.name && styles.selectedUpiApp
                  ]}
                  onPress={() => setSelectedUpiApp(app.name)}
                >
                  <View style={[styles.upiIcon, { backgroundColor: 'white' }]}>
                    <Image source={app.image} style={styles.upiImage} resizeMode="contain" />
                  </View>
                  <Text style={styles.upiAppName}>{app.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Card Details */}
        {selectedMethod === 'card' && (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Card Details</Text>
            <TextInput
              style={styles.input}
              placeholder="Card Number"
              placeholderTextColor="#999"
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="numeric"
            />
            <View style={styles.cardRow}>
              <TextInput
                style={[styles.input, { flex: 1, marginRight: 10 }]}
                placeholder="MM/YY"
                placeholderTextColor="#999"
                value={expiryDate}
                onChangeText={setExpiryDate}
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="CVV"
                placeholderTextColor="#999"
                value={cvv}
                onChangeText={setCvv}
                keyboardType="numeric"
                secureTextEntry
              />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Card Holder Name"
              placeholderTextColor="#999"
              value={cardHolderName}
              onChangeText={setCardHolderName}
            />
          </View>
        )}

        {/* Journey Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Journey Details</Text>
          <View style={styles.journeyRow}>
            <MaterialIcons name="swap-horiz" size={20} color="#FFD600" />
            <Text style={styles.journeyText}>Chennai → Bangalore</Text>
          </View>
          <View style={styles.journeyRow}>
            <MaterialIcons name="event" size={20} color="#2196F3" />
            <Text style={styles.journeyText}>Date: 25 Dec 2024</Text>
          </View>
          <View style={styles.journeyRow}>
            <MaterialIcons name="event-seat" size={20} color="#4CAF50" />
            <Text style={styles.journeyText}>Seats: 12, 13</Text>
          </View>
          <View style={styles.journeyRow}>
            <MaterialIcons name="directions-bus" size={20} color="#FF9800" />
            <Text style={styles.journeyText}>Bus: Red Express (AC Sleeper)</Text>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Important Information</Text>
          <View style={styles.infoRow}>
            <MaterialIcons name="security" size={20} color="#4CAF50" />
            <Text style={styles.infoText}>Your payment is secured with SSL encryption</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="receipt" size={20} color="#2196F3" />
            <Text style={styles.infoText}>E-ticket will be sent to your registered email</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="support-agent" size={20} color="#FF9800" />
            <Text style={styles.infoText}>24/7 customer support available</Text>
          </View>
        </View>
      </ScrollView>

      {/* Confirm Booking Button */}
      <TouchableOpacity 
        style={styles.confirmBtn}
        onPress={() => router.push('/confirmbooking')}
      >
        <MaterialIcons name="check-circle" size={24} color="#0a2342" />
        <Text style={styles.confirmText}>Confirm Booking - ₹{finalAmount}</Text>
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
  amountCard: {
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
  amountTitle: {
    color: '#0a2342',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountLabel: {
    color: '#666',
    fontSize: 16,
  },
  amountValue: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  finalAmountLabel: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
  },
  finalAmountValue: {
    color: '#FFD600',
    fontSize: 20,
    fontWeight: 'bold',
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
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  methodCard: {
    borderWidth: 2,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  selectedMethod: {
    borderColor: '#FFD600',
    backgroundColor: '#FFF9C4',
  },
  methodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  methodName: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: '600',
  },
  methodDescription: {
    color: '#666',
    fontSize: 14,
    marginTop: 2,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#FFD600',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFD600',
  },
  upiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  upiAppCard: {
    width: '48%',
    borderWidth: 2,
    borderColor: '#eee',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  selectedUpiApp: {
    borderColor: '#FFD600',
    backgroundColor: '#FFF9C4',
  },
  upiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  upiImage: {
    width: 32,
    height: 32,
  },
  upiAppName: {
    color: '#0a2342',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#0a2342',
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  journeyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  journeyText: {
    color: '#0a2342',
    fontSize: 16,
    marginLeft: 10,
  },
  confirmBtn: {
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
  confirmText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 10,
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
});

export default PaymentPage;
