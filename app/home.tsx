import React, { useRef, useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Animated } from 'react-native';
import Navbar from './navbar';
import { MaterialCommunityIcons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const services = [
  { label: 'Bus', icon: <MaterialCommunityIcons name="bus" size={36} color="#0a2342" /> },
  { label: 'Car Pooling', icon: <FontAwesome5 name="car-side" size={36} color="#0a2342" /> },
  { label: 'Taxi', icon: <MaterialCommunityIcons name="taxi" size={36} color="#0a2342" /> },
  { label: 'Bike', icon: <MaterialCommunityIcons name="bike" size={36} color="#0a2342" /> },
  { label: 'Auto', icon: <MaterialCommunityIcons name="rickshaw" size={36} color="#0a2342" /> },
  { label: 'Parcel', icon: <MaterialIcons name="local-shipping" size={36} color="#0a2342" /> },
];

const bottomCards = [
  { title: 'Offer 1', description: 'Get 10% off on your first ride!', image: require('../assets/images/offer1.png') },
  { title: 'Offer 2', description: 'Book a 10% off on carpooling.', image: require('../assets/images/offer2.png') },
  { title: 'Offer 3', description: 'Special discounts on parcels.', image: require('../assets/images/offer3.png') },
  { title: 'Offer 4', description: 'Free cancellation on all bookings!', image: require('../assets/images/offer1.png') },
  { title: 'Offer 5', description: 'Student discount up to 25% off.', image: require('../assets/images/offer2.png') },
  { title: 'Offer 6', description: 'Weekend special - 15% extra off.', image: require('../assets/images/offer3.png') },
];

const CARD_WIDTH = 220 + 16; // card width + marginRight

const Home = () => {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [menuVisible, setMenuVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-300)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1 >= bottomCards.length ? 0 : prev + 1;
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            x: next * CARD_WIDTH,
            animated: true,
          });
        }
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleMenu = () => {
    if (menuVisible) {
      Animated.timing(slideAnim, {
        toValue: -300,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setMenuVisible(false));
    } else {
      setMenuVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const closeMenu = () => {
    Animated.timing(slideAnim, {
      toValue: -300,
      duration: 300,
      useNativeDriver: false,
    }).start(() => setMenuVisible(false));
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      {/* Side Menu */}
      {menuVisible && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeMenu}
        />
      )}
      <Animated.View
        style={[
          styles.sideMenu,
          {
            transform: [{ translateX: slideAnim }],
          },
        ]}
      >
        <View style={styles.menuHeader}>
          <View style={styles.profileSection}>
            <View style={styles.profileIcon}>
              <MaterialIcons name="person" size={40} color="white" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>Vinay Kumar</Text>
              <Text style={styles.userEmail}>vinay.kumar@email.com</Text>
            </View>
          </View>
        </View>
        <View style={styles.menuItems}>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/profile');
            }}
          >
            <MaterialIcons name="person" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/live');
            }}
          >
            <MaterialIcons name="location-on" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Live</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/wallet');
            }}
          >
            <MaterialIcons name="account-balance-wallet" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Wallet</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/support');
            }}
          >
            <MaterialIcons name="support-agent" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Support</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/tracking');
            }}
          >
            <MaterialIcons name="local-shipping" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Tracking</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => {
              closeMenu();
              router.push('/settings');
            }}
          >
            <MaterialIcons name="settings" size={24} color="#0a2342" />
            <Text style={styles.menuItemText}>Settings</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutItem}>
            <MaterialIcons name="logout" size={24} color="#0a2342" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
      
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={toggleMenu} style={styles.menuButton}>
            <MaterialIcons name="menu" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>ZUII</Text>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => router.push('/notification')}
          >
            <MaterialIcons name="notifications" size={24} color="white" />
          </TouchableOpacity>
        </View>
        {/* Greeting */}
        <Text style={styles.greeting}>Hi Vinay ~</Text>
        <Text style={styles.subtitle}>Where do you want to go?</Text>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={22} color="#0a2342" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="From - To + Date"
            placeholderTextColor="#0a2342"
          />
        </View>
        {/* Service Label */}
        <Text style={styles.sectionLabel}>From - To service</Text>
        {/* Service Grid */}
        <View style={styles.grid}>
          {services.map((service, idx) => (
            <TouchableOpacity
              key={service.label}
              style={styles.card}
              onPress={
                service.label === 'Bus' 
                  ? () => router.replace('/selectloaction') 
                  : service.label === 'Car Pooling'
                  ? () => router.push('/searchlocationcar')
                  : service.label === 'Taxi'
                  ? () => router.push('/selectlocationtaxi')
                  : service.label === 'Bike'
                  ? () => router.push('/selectloactionbike')
                  : service.label === 'Auto'
                  ? () => router.push('/selectlocationauto')
                  : service.label === 'Parcel'
                  ? () => router.push('/parcel')
                  : undefined
              }
            >
              {service.icon}
              <Text style={styles.cardLabel}>{service.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Bottom Scrollable Cards */}
        <View style={{ marginTop: 12, marginBottom: 80 }}>
          <Text style={styles.sectionLabel}>Offers for you</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bottomCardScroll}
            ref={scrollRef}
            scrollEventThrottle={16}
            pagingEnabled={false}
          >
            {bottomCards.map((card, idx) => (
              <View key={card.title} style={styles.bottomCard}>
                <Image source={card.image} style={styles.offerImageBg} resizeMode="cover" />
                <View style={styles.offerOverlay}>
                  <Text style={styles.bottomCardTitle}>{card.title}</Text>
                  <Text style={styles.bottomCardDesc}>{card.description}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
      <Navbar active="Home" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a2342',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  menuButton: {
    width: 24,
    alignItems: 'center',
  },
  notificationButton: {
    width: 24,
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  sideMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 300,
    height: '100%',
    backgroundColor: 'white',
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuHeader: {
    backgroundColor: '#0a2342',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  menuItems: {
    paddingTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuItemText: {
    fontSize: 16,
    color: '#0a2342',
    marginLeft: 15,
    fontWeight: '500',
  },
  logoutSection: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: '#0a2342',
    marginLeft: 15,
    fontWeight: '500',
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 4,
    textAlign: 'center',
  },
  greeting: {
    color: 'white',
    fontSize: 20,
    marginBottom: 4,
    marginLeft: 20,
  },
  subtitle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
    marginLeft: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 24,
    marginHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0a2342',
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
    marginLeft: 20,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    width: '47%',
    height: 110,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardLabel: {
    fontSize: 16,
    color: '#0a2342',
    fontWeight: '600',
    marginTop: 8,
  },
  bottomCardScroll: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  bottomCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    width: 220,
    height: 140,
    marginRight: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: 'relative',
  },
  offerImageBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  offerOverlay: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(10,35,66,0.45)',
    padding: 16,
  },
  bottomCardTitle: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 6,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  bottomCardDesc: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default Home;
