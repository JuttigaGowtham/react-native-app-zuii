import React, { useRef, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Animated } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width: screenWidth } = Dimensions.get('window');

const welcomeData = [
  {
    id: 1,
    title: 'Welcome to ZUII',
    subtitle: 'Your Ultimate Travel Companion',
    description: 'Book buses, cars, and parcels with ease. Travel smart, travel safe.',
    image: require('../assets/images/offer1.png'),
    icon: 'directions-bus'
  },
  {
    id: 2,
    title: 'Smart Booking',
    subtitle: 'Quick & Easy Reservations',
    description: 'Find the best routes, compare prices, and book instantly with our smart booking system.',
    image: require('../assets/images/offer2.png'),
    icon: 'search'
  },
  {
    id: 3,
    title: 'Track Everything',
    subtitle: 'Real-time Updates',
    description: 'Track your buses, parcels, and deliveries in real-time. Never lose track again.',
    image: require('../assets/images/offer3.png'),
    icon: 'location-on'
  }
];

const Welcome = () => {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1 >= welcomeData.length ? 0 : prev + 1;
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            x: next * screenWidth,
            animated: true,
          });
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffset / screenWidth);
    setCurrentIndex(index);
  };

  const handleGetStarted = () => {
    router.push('/login');
  };

  const handleSignUp = () => {
    router.push('/home');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>ZUII</Text>
        <TouchableOpacity style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Image Carousel */}
      <View style={styles.carouselContainer}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.carousel}
        >
          {welcomeData.map((slide, index) => (
            <View key={slide.id} style={styles.slide}>
              <View style={styles.imageContainer}>
                <Image source={slide.image} style={styles.image} resizeMode="cover" />
                <View style={styles.imageOverlay}>
                                     <View style={styles.iconContainer}>
                     <MaterialIcons name={slide.icon as any} size={48} color="#FFD600" />
                   </View>
                </View>
              </View>
              
              <View style={styles.contentContainer}>
                <Text style={styles.slideTitle}>{slide.title}</Text>
                <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
                <Text style={styles.slideDescription}>{slide.description}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Dot Indicators */}
      <View style={styles.dotContainer}>
        {welcomeData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentIndex && styles.activeDot
            ]}
          />
        ))}
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        {/* Get Started Button */}
        <TouchableOpacity 
          style={styles.getStartedButton}
          onPress={handleGetStarted}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
          <MaterialIcons name="arrow-forward" size={24} color="#0a2342" />
        </TouchableOpacity>

        {/* Sign Up Section */}
        <View style={styles.signUpContainer}>
          <Text style={styles.signUpText}>Already have an account?</Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={styles.signUpLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* Terms and Privacy */}
        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>
            By continuing, you agree to our{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  logo: {
    color: '#FFD600',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  skipButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  skipText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  carouselContainer: {
    flex: 1,
    marginBottom: 20,
  },
  carousel: {
    flex: 1,
  },
  slide: {
    width: screenWidth,
    flex: 1,
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10,35,66,0.6)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  contentContainer: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  slideSubtitle: {
    fontSize: 18,
    color: '#FFD600',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  slideDescription: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#FFD600',
    width: 30,
  },
  bottomSection: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  getStartedButton: {
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  getStartedText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  signUpText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    marginRight: 8,
  },
  signUpLink: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  termsContainer: {
    alignItems: 'center',
  },
  termsText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: '#FFD600',
    textDecorationLine: 'underline',
  },
});

export default Welcome;
