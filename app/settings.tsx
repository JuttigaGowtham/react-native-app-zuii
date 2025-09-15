import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const Settings = () => {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [locationServices, setLocationServices] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(false);
  const [autoLogin, setAutoLogin] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // Handle logout logic here
            router.replace('/');
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Are you sure you want to delete your account?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // Handle account deletion logic here
          },
        },
      ]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Settings</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Profile Section */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.profileIcon}>
              <MaterialIcons name="person" size={40} color="white" />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Vinay Kumar</Text>
              <Text style={styles.profileEmail}>vinay.kumar@email.com</Text>
              <Text style={styles.profileStatus}>Premium Member</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <MaterialIcons name="edit" size={20} color="#FFD600" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionLabel}>Account Settings</Text>
          
          <View style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#4CAF50' + '20' }]}>
                  <MaterialIcons name="person" size={24} color="#4CAF50" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Personal Information</Text>
                  <Text style={styles.settingSubtitle}>Update your profile details</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#2196F3' + '20' }]}>
                  <MaterialIcons name="security" size={24} color="#2196F3" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Security</Text>
                  <Text style={styles.settingSubtitle}>Password, 2FA, and privacy</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FF9800' + '20' }]}>
                  <MaterialIcons name="payment" size={24} color="#FF9800" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Payment Methods</Text>
                  <Text style={styles.settingSubtitle}>Cards, UPI, and wallets</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#9C27B0' + '20' }]}>
                  <MaterialIcons name="location-on" size={24} color="#9C27B0" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Addresses</Text>
                  <Text style={styles.settingSubtitle}>Saved addresses and preferences</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* App Preferences */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionLabel}>App Preferences</Text>
          
          <View style={styles.settingCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FFD600' + '20' }]}>
                  <MaterialIcons name="notifications" size={24} color="#FFD600" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingSubtitle}>Push notifications and alerts</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={notifications ? '#0a2342' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#4CAF50' + '20' }]}>
                  <MaterialIcons name="my-location" size={24} color="#4CAF50" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Location Services</Text>
                  <Text style={styles.settingSubtitle}>GPS and location tracking</Text>
                </View>
              </View>
              <Switch
                value={locationServices}
                onValueChange={setLocationServices}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={locationServices ? '#0a2342' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#666' + '20' }]}>
                  <MaterialIcons name="dark-mode" size={24} color="#666" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Dark Mode</Text>
                  <Text style={styles.settingSubtitle}>Switch to dark theme</Text>
                </View>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={darkMode ? '#0a2342' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#2196F3' + '20' }]}>
                  <MaterialIcons name="fingerprint" size={24} color="#2196F3" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Biometric Login</Text>
                  <Text style={styles.settingSubtitle}>Fingerprint and face ID</Text>
                </View>
              </View>
              <Switch
                value={biometric}
                onValueChange={setBiometric}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={biometric ? '#0a2342' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                                 <View style={[styles.settingIcon, { backgroundColor: '#FF9800' + '20' }]}>
                   <MaterialIcons name="login" size={24} color="#FF9800" />
                 </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Auto Login</Text>
                  <Text style={styles.settingSubtitle}>Stay logged in</Text>
                </View>
              </View>
              <Switch
                value={autoLogin}
                onValueChange={setAutoLogin}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={autoLogin ? '#0a2342' : '#f4f3f4'}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#9C27B0' + '20' }]}>
                  <MaterialIcons name="data-usage" size={24} color="#9C27B0" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Data Saver</Text>
                  <Text style={styles.settingSubtitle}>Reduce data usage</Text>
                </View>
              </View>
              <Switch
                value={dataSaver}
                onValueChange={setDataSaver}
                trackColor={{ false: '#f0f0f0', true: '#FFD600' }}
                thumbColor={dataSaver ? '#0a2342' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        {/* Support & Help */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionLabel}>Support & Help</Text>
          
          <View style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#4CAF50' + '20' }]}>
                  <MaterialIcons name="help" size={24} color="#4CAF50" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Help Center</Text>
                  <Text style={styles.settingSubtitle}>FAQs and guides</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#2196F3' + '20' }]}>
                  <MaterialIcons name="support-agent" size={24} color="#2196F3" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Contact Support</Text>
                  <Text style={styles.settingSubtitle}>Chat with our team</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FF9800' + '20' }]}>
                  <MaterialIcons name="rate-review" size={24} color="#FF9800" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Rate App</Text>
                  <Text style={styles.settingSubtitle}>Share your feedback</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#9C27B0' + '20' }]}>
                  <MaterialIcons name="info" size={24} color="#9C27B0" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>About</Text>
                  <Text style={styles.settingSubtitle}>Version 2.1.0</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Account Actions */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionLabel}>Account Actions</Text>
          
          <View style={styles.settingCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FFD600' + '20' }]}>
                  <MaterialIcons name="logout" size={24} color="#FFD600" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>Logout</Text>
                  <Text style={styles.settingSubtitle}>Sign out of your account</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={handleDeleteAccount}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#FF5722' + '20' }]}>
                  <MaterialIcons name="delete-forever" size={24} color="#FF5722" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: '#FF5722' }]}>Delete Account</Text>
                  <Text style={styles.settingSubtitle}>Permanently delete your account</Text>
                </View>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Navbar active="Settings" />
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  backButton: {
    width: 24,
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 4,
    textAlign: 'center',
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0a2342',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  profileStatus: {
    fontSize: 12,
    color: '#FFD600',
    fontWeight: '600',
  },
  editButton: {
    padding: 8,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
    marginLeft: 20,
    fontWeight: '600',
  },
  settingCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a2342',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#666',
  },
});

export default Settings;
