import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SendParcelPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());
  
  // Form data
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropLocation: '',
    parcelWeight: '',
    parcelSize: '',
    parcelType: '',
    comments: '',
    receiverName: '',
    receiverMobile: '',
    photos: []
  });

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    Alert.alert(
      'Booking Confirmed!',
      'Your parcel booking has been submitted successfully. You can track your parcel in real-time.',
      [
        {
          text: 'Track Parcel',
          onPress: () => setCurrentStep(5)
        },
        {
          text: 'Go to Home',
          onPress: () => router.push('/home')
        }
      ]
    );
  };

  const renderStep1 = () => (
    <View style={[styles.card, { minHeight: 260 }]}>
      <Text style={styles.cardTitle}>Pickup & Drop Location</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Enter pickup and delivery locations</Text>
      <View style={styles.inputContainer}>
        <View style={styles.locationInput}>
          <Ionicons name="location" size={20} color="#4CAF50" />
          <TextInput
            style={styles.input}
            placeholder="Pickup Location"
            placeholderTextColor="#666"
            value={formData.pickupLocation}
            onChangeText={(text) => setFormData({...formData, pickupLocation: text})}
          />
        </View>
        <View style={styles.locationInput}>
          <Ionicons name="location" size={20} color="#FF5722" />
          <TextInput
            style={styles.input}
            placeholder="Drop Location"
            placeholderTextColor="#666"
            value={formData.dropLocation}
            onChangeText={(text) => setFormData({...formData, dropLocation: text})}
          />
        </View>
      </View>
      
      <TouchableOpacity style={styles.mapButton}>
        <Ionicons name="map" size={20} color="white" />
        <Text style={styles.mapButtonText}>View on Map</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Date & Time Picker</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Select pickup date and time</Text>
      
      <View style={styles.dateTimeContainer}>
        <TouchableOpacity 
          style={styles.dateTimeButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Ionicons name="calendar" size={20} color="#4CAF50" />
          <Text style={styles.dateTimeText}>
            {selectedDate.toLocaleDateString()}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.dateTimeButton}
          onPress={() => setShowTimePicker(true)}
        >
          <Ionicons name="time" size={20} color="#4CAF50" />
          <Text style={styles.dateTimeText}>
            {selectedTime.toLocaleTimeString().slice(0, 5)}
          </Text>
        </TouchableOpacity>
      </View>
      
      {showDatePicker && (
        <View style={styles.pickerModal}>
          <View style={styles.pickerContent}>
            <Text style={styles.pickerTitle}>Select Date</Text>
            <TextInput
              style={styles.pickerInput}
              placeholder="MM/DD/YYYY"
              placeholderTextColor="#666"
              value={selectedDate.toLocaleDateString()}
              onChangeText={(text) => {
                // Simple date validation
                if (text.length === 10) {
                  setShowDatePicker(false);
                }
              }}
            />
            <TouchableOpacity 
              style={styles.pickerButton}
              onPress={() => setShowDatePicker(false)}
            >
              <Text style={styles.pickerButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      
      {showTimePicker && (
        <View style={styles.pickerModal}>
          <View style={styles.pickerContent}>
            <Text style={styles.pickerTitle}>Select Time</Text>
            <TextInput
              style={styles.pickerInput}
              placeholder="HH:MM"
              placeholderTextColor="#666"
              value={selectedTime.toLocaleTimeString().slice(0, 5)}
              onChangeText={(text) => {
                // Simple time validation
                if (text.length === 5) {
                  setShowTimePicker(false);
                }
              }}
            />
            <TouchableOpacity 
              style={styles.pickerButton}
              onPress={() => setShowTimePicker(false)}
            >
              <Text style={styles.pickerButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.parcelCard}>
      <Text style={styles.cardTitle}>Parcel Details</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Provide parcel information</Text>
      <View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.parcelInputLabel}>Weight (kg)</Text>
            <TextInput
              style={styles.parcelInput}
              placeholder="0.5"
              placeholderTextColor="#bdbdbd"
              keyboardType="numeric"
              value={formData.parcelWeight}
              onChangeText={(text) => setFormData({...formData, parcelWeight: text})}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.parcelInputLabel}>Size</Text>
            <TextInput
              style={styles.parcelInput}
              placeholder="Small/Medium/Large"
              placeholderTextColor="#bdbdbd"
              value={formData.parcelSize}
              onChangeText={(text) => setFormData({...formData, parcelSize: text})}
            />
          </View>
        </View>
        <Text style={styles.parcelInputLabel}>Parcel Type</Text>
        <View style={styles.parcelTypeButtons}>
          {['Fragile', 'Perishable', 'Regular', 'Electronics'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.parcelTypeButton,
                formData.parcelType === type && styles.parcelTypeButtonActive
              ]}
              onPress={() => setFormData({...formData, parcelType: type})}
            >
              <Text style={[
                styles.parcelTypeButtonText,
                formData.parcelType === type && styles.parcelTypeButtonTextActive
              ]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.parcelInputLabel}>Comments (Optional)</Text>
        <TextInput
          style={styles.parcelTextArea}
          placeholder="Special instructions..."
          placeholderTextColor="#bdbdbd"
          multiline
          numberOfLines={3}
          value={formData.comments}
          onChangeText={(text) => setFormData({...formData, comments: text})}
        />
        <Text style={styles.parcelInputLabel}>Receiver Details</Text>
        <TextInput
          style={styles.parcelInput}
          placeholder="Receiver Name"
          placeholderTextColor="#bdbdbd"
          value={formData.receiverName}
          onChangeText={(text) => setFormData({...formData, receiverName: text})}
        />
        <TextInput
          style={styles.parcelInput}
          placeholder="Receiver Mobile Number"
          placeholderTextColor="#bdbdbd"
          keyboardType="phone-pad"
          value={formData.receiverMobile}
          onChangeText={(text) => setFormData({...formData, receiverMobile: text})}
        />
        <TouchableOpacity style={styles.parcelUploadButton}>
          <Ionicons name="camera" size={20} color="#FFD600" />
          <Text style={styles.parcelUploadButtonText}>Upload Parcel Photos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Booking Confirmation</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Review your booking details</Text>
      
      <View style={styles.confirmationCard}>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Pickup:</Text>
          <Text style={styles.confirmationValue}>{formData.pickupLocation}</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Drop:</Text>
          <Text style={styles.confirmationValue}>{formData.dropLocation}</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Date:</Text>
          <Text style={styles.confirmationValue}>{selectedDate.toLocaleDateString()}</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Time:</Text>
          <Text style={styles.confirmationValue}>{selectedTime.toLocaleTimeString().slice(0, 5)}</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Weight:</Text>
          <Text style={styles.confirmationValue}>{formData.parcelWeight} kg</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Type:</Text>
          <Text style={styles.confirmationValue}>{formData.parcelType}</Text>
        </View>
        <View style={styles.confirmationRow}>
          <Text style={styles.confirmationLabel}>Receiver:</Text>
          <Text style={styles.confirmationValue}>{formData.receiverName}</Text>
        </View>
      </View>
      
      <View style={styles.paymentOption}>
        <Ionicons name="card" size={20} color="#FFD600" />
        <Text style={styles.paymentText}>Pay at Handover - ₹150</Text>
      </View>
      
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Confirm Booking</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep5 = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Live Tracking</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Track your parcel in real-time</Text>
      
      <View style={styles.trackingCard}>
        <View style={styles.trackingStep}>
          <View style={[styles.trackingDot, styles.trackingDotActive]} />
          <View style={styles.trackingContent}>
            <Text style={styles.trackingTitle}>Parcel Picked Up</Text>
            <Text style={styles.trackingTime}>2:30 PM</Text>
          </View>
        </View>
        
        <View style={styles.trackingStep}>
          <View style={[styles.trackingDot, styles.trackingDotActive]} />
          <View style={styles.trackingContent}>
            <Text style={styles.trackingTitle}>In Transit</Text>
            <Text style={styles.trackingTime}>3:15 PM</Text>
          </View>
        </View>
        
        <View style={styles.trackingStep}>
          <View style={styles.trackingDot} />
          <View style={styles.trackingContent}>
            <Text style={styles.trackingTitle}>Out for Delivery</Text>
            <Text style={styles.trackingTime}>Expected 4:30 PM</Text>
          </View>
        </View>
        
        <View style={styles.trackingStep}>
          <View style={styles.trackingDot} />
          <View style={styles.trackingContent}>
            <Text style={styles.trackingTitle}>Delivered</Text>
            <Text style={styles.trackingTime}>Pending</Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity style={styles.mapButton}>
        <Ionicons name="map" size={20} color="white" />
        <Text style={styles.mapButtonText}>View Live Location</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep6 = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Delivery Confirmation</Text>
      <Text style={[styles.stepSubtitle, { color: '#0a2342', marginHorizontal: 0 }]}>Parcel has been delivered successfully!</Text>
      
      <View style={styles.successCard}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
        </View>
        <Text style={styles.successTitle}>Parcel Delivered!</Text>
        <Text style={styles.successMessage}>
          Your parcel has been successfully delivered to {formData.receiverName}
        </Text>
        
        <View style={styles.deliveryDetails}>
          <Text style={styles.deliveryLabel}>Delivery Time:</Text>
          <Text style={styles.deliveryValue}>4:45 PM</Text>
        </View>
        
        <View style={styles.deliveryDetails}>
          <Text style={styles.deliveryLabel}>Payment Status:</Text>
          <Text style={styles.deliveryValue}>Paid at Handover</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.homeButton}
        onPress={() => router.push('/home')}
      >
        <Text style={styles.homeButtonText}>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      case 6: return renderStep6();
      default: return renderStep1();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD700" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send a Parcel</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(currentStep / 6) * 100}%` }]} />
        </View>
        <Text style={styles.progressText}>Step {currentStep} of 6</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderCurrentStep()}
      </ScrollView>

      {/* Navigation Buttons */}
      {currentStep < 4 && (
        <View style={styles.navigationButtons}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>Next</Text>
            <Ionicons name="arrow-forward" size={20} color="white" />
          </TouchableOpacity>
        </View>
      )}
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
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFD600',
    borderRadius: 8,
  },
  progressText: {
    color: '#FFD600',
    fontSize: 12,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 0,
  },
  stepContainer: {
    paddingBottom: 100,
    paddingHorizontal: 0,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    color: '#FFD600',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 20,
    marginHorizontal: 20,
  },
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    flex: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#0a2342',
    paddingVertical: 10,
    backgroundColor: 'transparent',
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 20,
    marginHorizontal: 20,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  mapButtonText: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    marginHorizontal: 20,
  },
  dateTimeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 16,
    flex: 0.48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dateTimeText: {
    color: '#0a2342',
    fontSize: 16,
    marginLeft: 12,
  },
  formContainer: {
    gap: 20,
  },
  halfInput: {
    flex: 0.48,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
    backgroundColor: '#F5F5F5',
    borderRadius: 18,
    color: '#0a2342',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  typeButton: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#FFD600',
    marginRight: 8,
    marginBottom: 8,
  },
  typeButtonActive: {
    backgroundColor: '#FFD600',
    borderColor: '#FFD600',
  },
  typeButtonText: {
    color: '#0a2342',
    fontSize: 14,
  },
  typeButtonTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: '#FFD600',
    borderStyle: 'dashed',
    marginHorizontal: 20,
    marginBottom: 8,
  },
  uploadButtonText: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  confirmationCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  confirmationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  confirmationLabel: {
    color: '#0a2342',
    fontSize: 14,
  },
  confirmationValue: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentText: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  submitButton: {
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 8,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  submitButtonText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
  },
  trackingCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  trackingStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  trackingDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFD600',
    marginRight: 16,
  },
  trackingDotActive: {
    backgroundColor: '#0a2342',
  },
  trackingContent: {
    flex: 1,
  },
  trackingTitle: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: 'bold',
  },
  trackingTime: {
    color: '#BDBDBD',
    fontSize: 14,
    marginTop: 4,
  },
  successCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  successIcon: {
    marginBottom: 20,
  },
  successTitle: {
    color: '#0a2342',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  successMessage: {
    color: '#0a2342',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  deliveryDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
  },
  deliveryLabel: {
    color: '#0a2342',
    fontSize: 14,
  },
  deliveryValue: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
  },
  homeButton: {
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 8,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  homeButtonText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
  },
  navigationButtons: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    borderTopWidth: 0,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    shadowColor: '#FFD600',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  nextButtonText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  pickerModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  pickerContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  pickerTitle: {
    color: '#FFD600',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  pickerInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#0a2342',
    fontSize: 16,
    width: '100%',
    marginBottom: 16,
    textAlign: 'center',
  },
  pickerButton: {
    backgroundColor: '#FFD600',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  pickerButtonText: {
    color: '#0a2342',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepTitle: {
    color: '#FFD600',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    marginHorizontal: 20,
    marginTop: 8,
  },
  stepSubtitle: {
    color: 'white',
    fontSize: 16,
    marginBottom: 20,
    marginHorizontal: 20,
  },
  parcelCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginBottom: 24,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  parcelInputLabel: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  parcelInput: {
    backgroundColor: '#FFF9E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0a2342',
    marginBottom: 14,
  },
  parcelTextArea: {
    backgroundColor: '#FFF9E1',
    borderRadius: 12,
    color: '#0a2342',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    height: 80,
    textAlignVertical: 'top',
    marginBottom: 14,
  },
  parcelTypeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  parcelTypeButton: {
    backgroundColor: '#FFF9E1',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#FFD600',
    marginRight: 8,
    marginBottom: 8,
  },
  parcelTypeButtonActive: {
    backgroundColor: '#FFD600',
    borderColor: '#FFD600',
  },
  parcelTypeButtonText: {
    color: '#0a2342',
    fontSize: 14,
    fontWeight: 'bold',
  },
  parcelTypeButtonTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  parcelUploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9E1',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: '#FFD600',
    borderStyle: 'dashed',
    marginBottom: 8,
  },
  parcelUploadButtonText: {
    color: '#FFD600',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
