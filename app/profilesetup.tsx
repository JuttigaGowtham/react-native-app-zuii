import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const ProfileSetup = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    gender: '',
    dateOfBirth: '',
    emergencyContact: '',
    profilePicture: null,
  });

  const [selectedGender, setSelectedGender] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenderSelect = (gender: string) => {
    setSelectedGender(gender);
    setFormData(prev => ({
      ...prev,
      gender
    }));
  };

  const handleProfilePicture = () => {
    // Here you would typically open image picker
    Alert.alert('Profile Picture', 'Image picker functionality would be implemented here');
  };

  const handleSaveProfile = () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    
    // Here you would typically save the profile data
    Alert.alert('Success', 'Profile setup completed!', [
      { text: 'OK', onPress: () => router.push('/permission') }
    ]);
  };

  const isFormValid = formData.firstName && formData.lastName && formData.email;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>ZUII</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <Text style={styles.pageTitle}>Complete Your Profile</Text>
          <Text style={styles.pageSubtitle}>Help us personalize your experience</Text>

          {/* Profile Picture Section */}
          <View style={styles.profilePictureSection}>
            <TouchableOpacity style={styles.profilePictureContainer} onPress={handleProfilePicture}>
              {formData.profilePicture ? (
                <Image source={formData.profilePicture} style={styles.profilePicture} />
              ) : (
                <View style={styles.profilePicturePlaceholder}>
                  <MaterialIcons name="person" size={48} color="#FFD600" />
                </View>
              )}
              <View style={styles.cameraIcon}>
                <MaterialIcons name="camera-alt" size={20} color="white" />
              </View>
            </TouchableOpacity>
            <Text style={styles.profilePictureText}>Add Profile Picture</Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            {/* Name Fields */}
            <View style={styles.nameRow}>
              <View style={styles.nameField}>
                <Text style={styles.fieldLabel}>First Name *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.firstName}
                  onChangeText={(text) => handleInputChange('firstName', text)}
                  placeholder="Enter first name"
                  placeholderTextColor="#666"
                />
              </View>
              <View style={styles.nameField}>
                <Text style={styles.fieldLabel}>Last Name *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.lastName}
                  onChangeText={(text) => handleInputChange('lastName', text)}
                  placeholder="Enter last name"
                  placeholderTextColor="#666"
                />
              </View>
            </View>

            {/* Email Field */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Email Address *</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => handleInputChange('email', text)}
                placeholder="Enter email address"
                placeholderTextColor="#666"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Gender Selection */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Gender</Text>
              <View style={styles.genderContainer}>
                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    selectedGender === 'male' && styles.genderOptionSelected
                  ]}
                  onPress={() => handleGenderSelect('male')}
                >
                  <MaterialIcons 
                    name="male" 
                    size={24} 
                    color={selectedGender === 'male' ? '#0a2342' : '#666'} 
                  />
                  <Text style={[
                    styles.genderText,
                    selectedGender === 'male' && styles.genderTextSelected
                  ]}>Male</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    selectedGender === 'female' && styles.genderOptionSelected
                  ]}
                  onPress={() => handleGenderSelect('female')}
                >
                  <MaterialIcons 
                    name="female" 
                    size={24} 
                    color={selectedGender === 'female' ? '#0a2342' : '#666'} 
                  />
                  <Text style={[
                    styles.genderText,
                    selectedGender === 'female' && styles.genderTextSelected
                  ]}>Female</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.genderOption,
                    selectedGender === 'other' && styles.genderOptionSelected
                  ]}
                  onPress={() => handleGenderSelect('other')}
                >
                  <MaterialIcons 
                    name="person" 
                    size={24} 
                    color={selectedGender === 'other' ? '#0a2342' : '#666'} 
                  />
                  <Text style={[
                    styles.genderText,
                    selectedGender === 'other' && styles.genderTextSelected
                  ]}>Other</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Date of Birth */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                value={formData.dateOfBirth}
                onChangeText={(text) => handleInputChange('dateOfBirth', text)}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#666"
              />
            </View>

            {/* Emergency Contact */}
            <View style={styles.fieldContainer}>
              <Text style={styles.fieldLabel}>Emergency Contact</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact}
                onChangeText={(text) => handleInputChange('emergencyContact', text)}
                placeholder="Enter emergency contact number"
                placeholderTextColor="#666"
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity 
            style={[
              styles.saveButton,
              isFormValid && styles.saveButtonActive
            ]}
            onPress={handleSaveProfile}
            disabled={!isFormValid}
          >
            <Text style={[
              styles.saveButtonText,
              isFormValid && styles.saveButtonTextActive
            ]}>
              Complete Setup
            </Text>
            <MaterialIcons 
              name="check-circle" 
              size={24} 
              color={isFormValid ? "#0a2342" : "rgba(255,255,255,0.7)"} 
            />
          </TouchableOpacity>

          {/* Skip Option */}
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => router.push('/home')}
          >
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFD600',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  placeholder: {
    width: 40,
  },
  mainContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  pageSubtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  profilePictureSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  profilePictureContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  profilePicturePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,214,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,214,0,0.3)',
  },
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFD600',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profilePictureText: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: '600',
  },
  formContainer: {
    marginBottom: 40,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  nameField: {
    flex: 0.48,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: '#0a2342',
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 4,
  },
  genderOptionSelected: {
    backgroundColor: '#FFD600',
  },
  genderText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500',
  },
  genderTextSelected: {
    color: '#0a2342',
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: 'rgba(255,214,0,0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
  },
  saveButtonActive: {
    backgroundColor: '#FFD600',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'rgba(255,255,255,0.7)',
    marginRight: 8,
  },
  saveButtonTextActive: {
    color: '#0a2342',
  },
  skipButton: {
    alignItems: 'center',
  },
  skipText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default ProfileSetup;
