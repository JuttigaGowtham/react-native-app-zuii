import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, FontAwesome5, Ionicons, Entypo, Feather } from '@expo/vector-icons';

const helpTopics = [
  { label: 'Booking Issue', icon: <MaterialIcons name="error-outline" size={28} color="#FFD600" />, desc: 'Problems with booking, payment, or ticket generation.' },
  { label: 'Trip Cancellation', icon: <MaterialIcons name="cancel" size={28} color="#F44336" />, desc: 'Cancel your trip and know about refund policies.' },
  { label: 'Travel Information', icon: <Ionicons name="information-circle-outline" size={28} color="#2196F3" />, desc: 'Get details about routes, timings, and amenities.' },
  { label: 'Account & Payment', icon: <MaterialIcons name="account-balance-wallet" size={28} color="#4CAF50" />, desc: 'Issues with your account, login, or payment methods.' },
  { label: 'Parcel Services', icon: <FontAwesome5 name="box-open" size={26} color="#9C27B0" />, desc: 'Help with sending or receiving parcels.' },
  { label: 'General Queries', icon: <Feather name="help-circle" size={28} color="#FF9800" />, desc: 'Other questions and general information.' },
  { label: 'Track Bus', icon: <MaterialIcons name="directions-bus" size={28} color="#0a2342" />, desc: 'Track your bus in real time.' },
];

const faqs = [
  {
    q: 'How do I book a bus ticket?',
    a: 'Go to the home page, enter your route and date, and click on Search for Buses. Select your bus and proceed to payment.'
  },
  {
    q: 'Can I cancel my booking and get a refund?',
    a: 'Yes, you can cancel your booking from the Bookings page. Refunds are processed as per our cancellation policy.'
  },
  {
    q: 'How do I track my bus?',
    a: 'Use the Track Bus option in the Get Help section or Bookings page to see your bus location in real time.'
  },
  {
    q: 'What documents do I need to travel?',
    a: 'Carry a valid ID proof and your ticket (printed or digital) for verification.'
  },
  {
    q: 'How do I change my travel date?',
    a: 'Contact support or use the Manage Booking option to request a date change.'
  },
  {
    q: 'What are the payment options?',
    a: 'We accept credit/debit cards, UPI, net banking, and wallets.'
  },
  {
    q: 'How do I contact customer support?',
    a: 'Use the Contact section below for live chat, call, or email support.'
  },
];

const contacts = [
  { label: 'Live Chat', icon: <Ionicons name="chatbubble-ellipses-outline" size={22} color="#2196F3" />, value: 'Start a chat with our support team.' },
  { label: 'Call Us', icon: <Feather name="phone-call" size={22} color="#4CAF50" />, value: '+1 800 123 4567' },
  { label: 'Email Support', icon: <MaterialIcons name="email" size={22} color="#FFD600" />, value: 'support@redbus.com' },
  { label: 'Support Hours', icon: <MaterialIcons name="access-time" size={22} color="#0a2342" />, value: '24/7' },
  { label: 'Emergency Support', icon: <MaterialIcons name="report-problem" size={22} color="#F44336" />, value: 'Available for urgent issues only.' },
];

const Support = () => {
  const [openFaq, setOpenFaq] = useState(-1);
  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <MaterialIcons name="support-agent" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Support</Text>
        </View>
        {/* Get Help Section */}
        <Text style={styles.sectionLabel}><Feather name="help-circle" size={18} color="#FFD600" /> Get Help</Text>
        <View style={styles.helpGrid}>
          {helpTopics.map((topic, idx) => (
            <View key={topic.label} style={styles.helpCard}>
              <View style={styles.helpIconCircle}>{topic.icon}</View>
              <Text style={styles.helpLabel}>{topic.label}</Text>
              <Text style={styles.helpDesc}>{topic.desc}</Text>
            </View>
          ))}
        </View>
        {/* FAQ Section */}
        <Text style={styles.sectionLabel}><MaterialIcons name="question-answer" size={18} color="#FFD600" /> FAQ</Text>
        <View style={[styles.infoCard, { borderLeftColor: '#2196F3', borderLeftWidth: 5 }] }>
          {faqs.map((item, idx) => (
            <View key={item.q}>
              <TouchableOpacity style={styles.faqRow} onPress={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                <Feather name="help-circle" size={18} color="#2196F3" style={{ marginRight: 8 }} />
                <Text style={styles.faqText}>{item.q}</Text>
                <MaterialIcons name={openFaq === idx ? 'expand-less' : 'expand-more'} size={22} color="#0a2342" style={{ marginLeft: 'auto' }} />
              </TouchableOpacity>
              {openFaq === idx && (
                <Text style={styles.faqAnswer}>{item.a}</Text>
              )}
            </View>
          ))}
        </View>
        {/* Contact Section */}
        <Text style={styles.sectionLabel}><MaterialIcons name="contact-phone" size={18} color="#FFD600" /> Contact</Text>
        <View style={styles.contactCardsContainer}>
          {contacts.map((c, idx) => (
            <View key={c.label} style={styles.contactCard}>
              <View style={styles.contactIconCircle}>{c.icon}</View>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactText}>{c.label}</Text>
                {c.value && <Text style={styles.contactValue}>{c.value}</Text>}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <Navbar active="Support" />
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
  helpGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  helpCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    width: '47%',
    minHeight: 130,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
    padding: 8,
  },
  helpIconCircle: {
    backgroundColor: '#F5F6FA',
    borderRadius: 32,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  helpLabel: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  helpDesc: {
    color: '#666',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 5,
  },
  faqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  faqText: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: '600',
  },
  faqAnswer: {
    color: '#2196F3',
    fontSize: 14,
    marginLeft: 32,
    marginBottom: 10,
    marginTop: -6,
  },
  contactCardsContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  contactCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  contactIconCircle: {
    backgroundColor: '#F5F6FA',
    borderRadius: 24,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  contactText: {
    color: '#0a2342',
    fontSize: 15,
    fontWeight: '600',
  },
  contactValue: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
});

export default Support;
