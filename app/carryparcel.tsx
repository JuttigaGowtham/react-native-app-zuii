import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, TextInput, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CarryParcelPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('travel');

  // Travel Details Form Data
  const [travelForm, setTravelForm] = useState({
    fromLocation: '',
    toLocation: '',
    departureDate: '',
    departureTime: '',
    transportMode: '',
    maxWeight: '',
    description: ''
  });

  // Search Data
  const [searchForm, setSearchForm] = useState({
    fromLocation: '',
    toLocation: '',
    date: ''
  });

  // Mock Data
  const availableTravellers = [
    { id: 1, name: 'Rahul Kumar', rating: 4.8, transport: 'Bus', from: 'Mumbai', to: 'Delhi', date: '15 Dec', price: '₹200' },
    { id: 2, name: 'Priya Singh', rating: 4.9, transport: 'Train', from: 'Bangalore', to: 'Chennai', date: '18 Dec', price: '₹150' },
    { id: 3, name: 'Amit Patel', rating: 4.7, transport: 'Car', from: 'Pune', to: 'Mumbai', date: '20 Dec', price: '₹100' },
  ];

  const availableParcels = [
    { id: 1, type: 'Electronics', weight: '2kg', from: 'Mumbai', to: 'Delhi', date: '15 Dec', reward: '₹300', description: 'Laptop package' },
    { id: 2, type: 'Documents', weight: '0.5kg', from: 'Bangalore', to: 'Chennai', date: '18 Dec', reward: '₹150', description: 'Important documents' },
    { id: 3, type: 'Clothing', weight: '1kg', from: 'Pune', to: 'Mumbai', date: '20 Dec', reward: '₹200', description: 'Fashion items' },
  ];

  const handleBack = () => {
    router.back();
  };

  const handleSubmitTravel = () => {
    // Handle travel details submission
    alert('Travel details posted successfully!');
  };

  const handleContactTraveller = (traveller: any) => {
    alert(`Contacting ${traveller.name}...`);
  };

  const handleApplyParcel = (parcel: any) => {
    // Navigate to payment page
    router.push('/payment');
  };

  const renderTravelDetailsTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Post Your Travel Plans</Text>
        <Text style={styles.cardSubtitle}>Share your journey and earn money</Text>
        
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>From Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#4CAF50" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter departure city"
                placeholderTextColor="#bdbdbd"
                value={travelForm.fromLocation}
                onChangeText={(text) => setTravelForm({...travelForm, fromLocation: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>To Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#FF5722" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter destination city"
                placeholderTextColor="#bdbdbd"
                value={travelForm.toLocation}
                onChangeText={(text) => setTravelForm({...travelForm, toLocation: text})}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.inputLabel}>Departure Date</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="calendar" size={20} color="#4CAF50" style={styles.inputIcon} />
                <TextInput
                  style={styles.inputField}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="#bdbdbd"
                  value={travelForm.departureDate}
                  onChangeText={(text) => setTravelForm({...travelForm, departureDate: text})}
                />
              </View>
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.inputLabel}>Time</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="time" size={20} color="#4CAF50" style={styles.inputIcon} />
                <TextInput
                  style={styles.inputField}
                  placeholder="HH:MM"
                  placeholderTextColor="#bdbdbd"
                  value={travelForm.departureTime}
                  onChangeText={(text) => setTravelForm({...travelForm, departureTime: text})}
                />
              </View>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Transport Mode</Text>
            <View style={styles.transportButtons}>
              {['Bus', 'Train', 'Car', 'Flight'].map((mode) => (
                <TouchableOpacity
                  key={mode}
                  style={[
                    styles.transportButton,
                    travelForm.transportMode === mode && styles.transportButtonActive
                  ]}
                  onPress={() => setTravelForm({...travelForm, transportMode: mode})}
                >
                  <Text style={[
                    styles.transportButtonText,
                    travelForm.transportMode === mode && styles.transportButtonTextActive
                  ]}>
                    {mode}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Maximum Weight (kg)</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="scale" size={20} color="#4CAF50" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="5"
                placeholderTextColor="#bdbdbd"
                keyboardType="numeric"
                value={travelForm.maxWeight}
                onChangeText={(text) => setTravelForm({...travelForm, maxWeight: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Description (Optional)</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="document-text" size={20} color="#4CAF50" style={styles.inputIcon} />
              <TextInput
                style={[styles.inputField, styles.textArea]}
                placeholder="Any special requirements or notes..."
                placeholderTextColor="#bdbdbd"
                multiline
                numberOfLines={3}
                value={travelForm.description}
                onChangeText={(text) => setTravelForm({...travelForm, description: text})}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmitTravel}>
            <Text style={styles.submitButtonText}>Post Travel Details</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );

  const renderSearchTravellersTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Search Available Travellers</Text>
        <Text style={styles.cardSubtitle}>Find people traveling your route</Text>
        
        <View style={styles.searchForm}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>From Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#FF9800" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter departure city"
                placeholderTextColor="#bdbdbd"
                value={searchForm.fromLocation}
                onChangeText={(text) => setSearchForm({...searchForm, fromLocation: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>To Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#FF9800" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter destination city"
                placeholderTextColor="#bdbdbd"
                value={searchForm.toLocation}
                onChangeText={(text) => setSearchForm({...searchForm, toLocation: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="calendar" size={20} color="#FF9800" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#bdbdbd"
                value={searchForm.date}
                onChangeText={(text) => setSearchForm({...searchForm, date: text})}
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Available Travellers</Text>
        <FlatList
          data={availableTravellers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <View style={styles.itemHeader}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle}>{item.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#FFD600" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                </View>
                <Text style={styles.itemPrice}>{item.price}</Text>
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemDetail}>{item.transport} • {item.from} → {item.to}</Text>
                <Text style={styles.itemDetail}>Date: {item.date}</Text>
              </View>
              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => handleContactTraveller(item)}
              >
                <Text style={styles.contactButtonText}>Contact</Text>
              </TouchableOpacity>
            </View>
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );

  const renderSearchParcelTab = () => (
    <ScrollView style={styles.tabContent}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Search Available Parcels</Text>
        <Text style={styles.cardSubtitle}>Find parcels to carry on your route</Text>
        
        <View style={styles.searchForm}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>From Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#2196F3" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter departure city"
                placeholderTextColor="#bdbdbd"
                value={searchForm.fromLocation}
                onChangeText={(text) => setSearchForm({...searchForm, fromLocation: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>To Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="location" size={20} color="#2196F3" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="Enter destination city"
                placeholderTextColor="#bdbdbd"
                value={searchForm.toLocation}
                onChangeText={(text) => setSearchForm({...searchForm, toLocation: text})}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Date</Text>
            <View style={styles.inputContainer}>
              <Ionicons name="calendar" size={20} color="#2196F3" style={styles.inputIcon} />
              <TextInput
                style={styles.inputField}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#bdbdbd"
                value={searchForm.date}
                onChangeText={(text) => setSearchForm({...searchForm, date: text})}
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Available Parcels</Text>
        <FlatList
          data={availableParcels}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <View style={styles.itemHeader}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle}>{item.type}</Text>
                  <Text style={styles.itemWeight}>{item.weight}</Text>
                </View>
                <Text style={styles.itemReward}>{item.reward}</Text>
              </View>
              <View style={styles.itemDetails}>
                <Text style={styles.itemDetail}>{item.from} → {item.to}</Text>
                <Text style={styles.itemDetail}>Date: {item.date}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
              </View>
              <TouchableOpacity 
                style={styles.applyButton}
                onPress={() => handleApplyParcel(item)}
              >
                <Text style={styles.applyButtonText}>Apply to Carry</Text>
              </TouchableOpacity>
            </View>
          )}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'travel':
        return renderTravelDetailsTab();
      case 'travellers':
        return renderSearchTravellersTab();
      case 'parcels':
        return renderSearchParcelTab();
      default:
        return renderTravelDetailsTab();
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFD600" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Carry a Parcel</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'travel' && styles.activeTab]}
          onPress={() => setActiveTab('travel')}
        >
          <Ionicons 
            name="car" 
            size={20} 
            color={activeTab === 'travel' ? '#FFD600' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'travel' && styles.activeTabText]}>
            Travel Details
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'travellers' && styles.activeTab]}
          onPress={() => setActiveTab('travellers')}
        >
          <Ionicons 
            name="people" 
            size={20} 
            color={activeTab === 'travellers' ? '#FFD600' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'travellers' && styles.activeTabText]}>
            Search Travellers
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'parcels' && styles.activeTab]}
          onPress={() => setActiveTab('parcels')}
        >
          <Ionicons 
            name="cube" 
            size={20} 
            color={activeTab === 'parcels' ? '#FFD600' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'parcels' && styles.activeTabText]}>
            Search Parcels
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      {renderTabContent()}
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 6,
  },
  activeTab: {
    backgroundColor: '#FFD600',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#0a2342',
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  formContainer: {
    gap: 16,
  },
  searchForm: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  inputIcon: {
    marginRight: 8,
  },
  inputField: {
    flex: 1,
    fontSize: 16,
    color: '#0a2342',
    paddingVertical: 8,
    marginLeft: 8,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfInput: {
    flex: 1,
  },
  transportButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  transportButton: {
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#FFD600',
  },
  transportButtonActive: {
    backgroundColor: '#FFD600',
  },
  transportButtonText: {
    color: '#0a2342',
    fontSize: 14,
    fontWeight: 'bold',
  },
  transportButtonTextActive: {
    color: 'white',
  },
  submitButton: {
    backgroundColor: '#FFD600',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#0a2342',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listItem: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 4,
  },
  itemWeight: {
    fontSize: 14,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    fontWeight: 'bold',
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD600',
  },
  itemReward: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  itemDetails: {
    marginBottom: 12,
  },
  itemDetail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  contactButton: {
    backgroundColor: '#FF9800',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  applyButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
