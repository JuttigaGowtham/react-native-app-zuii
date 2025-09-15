import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const Permission = () => {
  const router = useRouter();
  const [permissions, setPermissions] = useState({
    location: false,
    notification: false,
  });

  const handleLocationPermission = () => {
    // Here you would typically request location permission
    Alert.alert(
      'Location Permission',
      'Allow ZUII to access your location to find nearby services and provide accurate pickup/drop locations?',
      [
        {
          text: 'Don\'t Allow',
          style: 'cancel',
          onPress: () => console.log('Location permission denied'),
        },
        {
          text: 'Allow',
          onPress: () => {
            setPermissions(prev => ({ ...prev, location: true }));
            Alert.alert('Success', 'Location permission granted!');
          },
        },
      ]
    );
  };

  const handleNotificationPermission = () => {
    // Here you would typically request notification permission
    Alert.alert(
      'Notification Permission',
      'Allow ZUII to send you notifications about your bookings, offers, and important updates?',
      [
        {
          text: 'Don\'t Allow',
          style: 'cancel',
          onPress: () => console.log('Notification permission denied'),
        },
        {
          text: 'Allow',
          onPress: () => {
            setPermissions(prev => ({ ...prev, notification: true }));
            Alert.alert('Success', 'Notification permission granted!');
          },
        },
      ]
    );
  };

  const handleContinue = () => {
    router.push('/home');
  };



  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>ZUII</Text>
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="security" size={64} color="#FFD600" />
            </View>
            <Text style={styles.welcomeTitle}>Enable Permissions</Text>
            <Text style={styles.welcomeSubtitle}>
              Help us provide you with the best experience by allowing these permissions
            </Text>
          </View>

          {/* Permissions Section */}
          <View style={styles.permissionsSection}>
            {/* Location Permission */}
            <View style={styles.permissionCard}>
              <View style={styles.permissionHeader}>
                <View style={styles.permissionIcon}>
                  <MaterialIcons name="location-on" size={32} color="#FFD600" />
                </View>
                <View style={styles.permissionInfo}>
                  <Text style={styles.permissionTitle}>Location Access</Text>
                  <Text style={styles.permissionDescription}>
                    Find nearby services and get accurate pickup/drop locations
                  </Text>
                </View>
                <View style={styles.permissionStatus}>
                  {permissions.location ? (
                    <View style={styles.statusGranted}>
                      <MaterialIcons name="check-circle" size={24} color="#4CAF50" />
                    </View>
                  ) : (
                    <View style={styles.statusPending}>
                      <MaterialIcons name="pending" size={24} color="#FF9800" />
                    </View>
                  )}
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.permissionButton,
                  permissions.location && styles.permissionButtonGranted
                ]}
                onPress={handleLocationPermission}
                disabled={permissions.location}
              >
                <Text style={[
                  styles.permissionButtonText,
                  permissions.location && styles.permissionButtonTextGranted
                ]}>
                  {permissions.location ? 'Granted' : 'Allow Location Access'}
                </Text>
                {!permissions.location && (
                  <MaterialIcons name="arrow-forward" size={20} color="white" />
                )}
              </TouchableOpacity>
            </View>

            {/* Notification Permission */}
            <View style={styles.permissionCard}>
              <View style={styles.permissionHeader}>
                <View style={styles.permissionIcon}>
                  <MaterialIcons name="notifications" size={32} color="#FFD600" />
                </View>
                <View style={styles.permissionInfo}>
                  <Text style={styles.permissionTitle}>Notifications</Text>
                  <Text style={styles.permissionDescription}>
                    Get updates about your bookings, offers, and important alerts
                  </Text>
                </View>
                <View style={styles.permissionStatus}>
                  {permissions.notification ? (
                    <View style={styles.statusGranted}>
                      <MaterialIcons name="check-circle" size={24} color="#4CAF50" />
                    </View>
                  ) : (
                    <View style={styles.statusPending}>
                      <MaterialIcons name="pending" size={24} color="#FF9800" />
                    </View>
                  )}
                </View>
              </View>
              <TouchableOpacity
                style={[
                  styles.permissionButton,
                  permissions.notification && styles.permissionButtonGranted
                ]}
                onPress={handleNotificationPermission}
                disabled={permissions.notification}
              >
                <Text style={[
                  styles.permissionButtonText,
                  permissions.notification && styles.permissionButtonTextGranted
                ]}>
                  {permissions.notification ? 'Granted' : 'Allow Notifications'}
                </Text>
                {!permissions.notification && (
                  <MaterialIcons name="arrow-forward" size={20} color="white" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Benefits Section */}
          <View style={styles.benefitsSection}>
            <Text style={styles.benefitsTitle}>Why these permissions?</Text>
            <View style={styles.benefitItem}>
              <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
              <Text style={styles.benefitText}>Faster booking with auto-location detection</Text>
            </View>
            <View style={styles.benefitItem}>
              <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
              <Text style={styles.benefitText}>Real-time updates on your journey</Text>
            </View>
            <View style={styles.benefitItem}>
              <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
              <Text style={styles.benefitText}>Exclusive offers and discounts</Text>
            </View>
            <View style={styles.benefitItem}>
              <MaterialIcons name="check-circle" size={20} color="#4CAF50" />
              <Text style={styles.benefitText}>Important safety and service alerts</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionSection}>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueButtonText}>Continue to App</Text>
              <MaterialIcons name="arrow-forward" size={24} color="#0a2342" />
            </TouchableOpacity>
          </View>

          {/* Privacy Note */}
          <View style={styles.privacySection}>
            <Text style={styles.privacyText}>
              Your privacy is important to us. You can change these permissions anytime in your device settings.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a2342',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    color: '#FFD600',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,214,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: 'rgba(255,214,0,0.3)',
  },
  welcomeTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  welcomeSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  permissionsSection: {
    marginBottom: 40,
  },
  permissionCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  permissionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,214,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  permissionInfo: {
    flex: 1,
  },
  permissionTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  permissionDescription: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 20,
  },
  permissionStatus: {
    marginLeft: 12,
  },
  statusGranted: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(76,175,80,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusPending: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,152,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionButton: {
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 14,
  },
  permissionButtonGranted: {
    backgroundColor: 'rgba(76,175,80,0.2)',
  },
  permissionButtonText: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  permissionButtonTextGranted: {
    color: '#4CAF50',
  },
  benefitsSection: {
    marginBottom: 40,
  },
  benefitsTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  actionSection: {
    marginBottom: 24,
  },
  continueButton: {
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  continueButtonText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  skipButton: {
    alignItems: 'center',
  },
  skipText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  privacySection: {
    paddingHorizontal: 20,
  },
  privacyText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default Permission;
