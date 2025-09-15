import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ParcelPage() {
  const router = useRouter();

  const handleSendParcel = () => {
    // Navigate to send parcel flow
    router.push('/sendparcel');
  };

  const handleCarryParcel = () => {
    // Navigate to carry parcel flow
    router.push('/carryparcel');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD600" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Parcel Services</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>Choose Your Parcel Service</Text>
          <Text style={styles.subtitleText}>
            Send packages or earn by carrying parcels for others
          </Text>
        </View>

        {/* Service Cards */}
        <View style={styles.cardsContainer}>
          {/* Send a Parcel Card */}
          <TouchableOpacity style={styles.serviceCard} onPress={handleSendParcel}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#4CAF50' }]}>
                <Ionicons name="send" size={32} color="white" />
              </View>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Send a Parcel</Text>
                <Text style={styles.cardSubtitle}>Ship your packages</Text>
              </View>
            </View>
            
            <View style={styles.cardContent}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.featureText}>Door-to-door delivery</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.featureText}>Real-time tracking</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.featureText}>Secure packaging</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.priceText}>Starting from ₹50</Text>
              <View style={styles.arrowContainer}>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </View>
            </View>
          </TouchableOpacity>

          {/* Carry a Parcel Card */}
          <TouchableOpacity style={styles.serviceCard} onPress={handleCarryParcel}>
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#FF9800' }]}>
                <Ionicons name="briefcase" size={32} color="white" />
              </View>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Carry a Parcel</Text>
                <Text style={styles.cardSubtitle}>Earn while traveling</Text>
              </View>
            </View>
            
            <View style={styles.cardContent}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#FF9800" />
                <Text style={styles.featureText}>Earn extra money</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#FF9800" />
                <Text style={styles.featureText}>Flexible schedules</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#FF9800" />
                <Text style={styles.featureText}>Verified customers</Text>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.priceText}>Earn up to ₹500</Text>
              <View style={styles.arrowContainer}>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Ionicons name="information-circle" size={24} color="#FFD600" />
            <Text style={styles.infoText}>
              Both services are available 24/7. Track your parcels in real-time and earn rewards for carrying packages.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a2342',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#0a2342',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFD600',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  welcomeSection: {
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD600',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
  },
  cardsContainer: {
    gap: 20,
    marginBottom: 30,
  },
  serviceCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  cardContent: {
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#0a2342',
    marginLeft: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  priceText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD600',
  },
  arrowContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFD600',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    marginBottom: 30,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoText: {
    fontSize: 14,
    color: '#0a2342',
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
});
