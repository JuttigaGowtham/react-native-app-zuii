import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Modal, TextInput, Switch } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, Ionicons, Feather, FontAwesome5, Entypo } from '@expo/vector-icons';

const initialUser = {
  name: 'Vinay Kumar',
  email: 'vinay.kumar@email.com',
  phone: '+91 9876543210',
  dob: '1995-08-15',
  gender: 'Male',
  address: '123, Main Street, Bangalore, India',
  language: 'English',
  notifications: 'Enabled',
  savedAddresses: [
    '123, Main Street, Bangalore, India',
    '456, Residency Road, Chennai, India',
  ],
  cards: [
    { number: '**** **** **** 1234', name: 'Vinay Kumar', expiry: '12/26' },
    { number: '**** **** **** 5678', name: 'Vinay Kumar', expiry: '09/25' },
  ],
};

type EditModalState = {
  visible: boolean;
  card: string;
  values: any;
  idx?: number | null;
};

const Profile = () => {
  const [user, setUser] = useState(initialUser);
  const [editModal, setEditModal] = useState<EditModalState>({ visible: false, card: '', values: {} });
  const [theme, setTheme] = useState('dark');

  const isDark = theme === 'dark';
  const cardBg = isDark ? 'white' : '#f5f6fa';
  const textColor = isDark ? '#0a2342' : '#222';
  const labelColor = isDark ? '#666' : '#444';

  // Open modal for a card, prefill all fields
  const openEdit = (card: string, idx?: number) => {
    if (card === 'profile') {
      setEditModal({ visible: true, card, values: { name: user.name, email: user.email } });
    } else if (card === 'personal') {
      setEditModal({ visible: true, card, values: { phone: user.phone, dob: user.dob, gender: user.gender } });
    } else if (card === 'address') {
      setEditModal({ visible: true, card, values: { address: user.address } });
    } else if (card === 'preferences') {
      setEditModal({ visible: true, card, values: { language: user.language, notifications: user.notifications } });
    } else if (card === 'savedAddresses' && typeof idx === 'number') {
      setEditModal({ visible: true, card, values: { address: user.savedAddresses[idx] }, idx });
    } else if (card === 'cards' && typeof idx === 'number') {
      setEditModal({ visible: true, card, values: { number: user.cards[idx].number, name: user.cards[idx].name, expiry: user.cards[idx].expiry }, idx });
    }
  };
  const closeEdit = () => setEditModal({ visible: false, card: '', values: {} });
  const saveEdit = () => {
    const { card, values, idx } = editModal;
    if (card === 'profile') {
      setUser({ ...user, name: values.name, email: values.email });
    } else if (card === 'personal') {
      setUser({ ...user, phone: values.phone, dob: values.dob, gender: values.gender });
    } else if (card === 'address') {
      setUser({ ...user, address: values.address });
    } else if (card === 'preferences') {
      setUser({ ...user, language: values.language, notifications: values.notifications });
    } else if (card === 'savedAddresses' && typeof idx === 'number') {
      const updated = [...user.savedAddresses];
      updated[idx] = values.address;
      setUser({ ...user, savedAddresses: updated });
    } else if (card === 'cards' && typeof idx === 'number') {
      const updated = [...user.cards];
      updated[idx] = { ...updated[idx], ...values };
      setUser({ ...user, cards: updated });
    }
    closeEdit();
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0a2342' : '#fff' }}>
      {/* Light/Dark Mode Toggle */}
      <View style={styles.toggleRow}>
        <Text style={{ color: isDark ? 'white' : '#0a2342', fontWeight: 'bold', fontSize: 16 }}>Dark Mode</Text>
        <Switch
          value={isDark}
          onValueChange={() => setTheme(isDark ? 'light' : 'dark')}
          thumbColor={isDark ? '#FFD600' : '#0a2342'}
          trackColor={{ false: '#bbb', true: '#FFD600' }}
        />
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.profileHeaderRow}>
            <View style={styles.avatarCircle}>
              <Ionicons name="person" size={38} color={textColor} />
            </View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={[styles.profileName, { color: textColor }]}>{user.name}</Text>
              <Text style={[styles.profileEmail, { color: labelColor }]}>{user.email}</Text>
            </View>
            <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('profile')}>
              <Feather name="edit" size={20} color="#FFD600" />
            </TouchableOpacity>
          </View>
        </View>
        {/* Personal Info Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}><MaterialIcons name="person" size={18} color="#2196F3" /> Personal Info</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('personal')}><Feather name="edit" size={20} color="#FFD600" /></TouchableOpacity>
          </View>
          <View style={styles.infoRow}><Feather name="phone" size={18} color="#4CAF50" /><Text style={[styles.infoText, { color: textColor }]}>{user.phone}</Text></View>
          <View style={styles.infoRow}><MaterialIcons name="cake" size={18} color="#FF9800" /><Text style={[styles.infoText, { color: textColor }]}>{user.dob}</Text></View>
          <View style={styles.infoRow}><FontAwesome5 name="venus-mars" size={16} color="#9C27B0" /><Text style={[styles.infoText, { color: textColor }]}>{user.gender}</Text></View>
        </View>
        {/* Address Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}><Entypo name="location-pin" size={18} color="#F44336" /> Address</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('address')}><Feather name="edit" size={20} color="#FFD600" /></TouchableOpacity>
          </View>
          <View style={styles.infoRow}><Entypo name="location" size={18} color="#F44336" /><Text style={[styles.infoText, { color: textColor }]}>{user.address}</Text></View>
        </View>
        {/* Saved Addresses Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}><Entypo name="address" size={18} color="#2196F3" /> Saved Addresses</Text>
          </View>
          {user.savedAddresses.map((addr, idx) => (
            <View key={idx} style={styles.infoRow}>
              <Entypo name="location" size={18} color="#2196F3" />
              <Text style={[styles.infoText, { color: textColor }]}>{addr}</Text>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('savedAddresses', idx)}><Feather name="edit" size={18} color="#FFD600" /></TouchableOpacity>
            </View>
          ))}
        </View>
        {/* Card Details Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}><MaterialIcons name="credit-card" size={18} color="#FFD600" /> Card Details</Text>
          </View>
          {user.cards.map((card, idx) => (
            <View key={idx} style={styles.infoRow}>
              <MaterialIcons name="credit-card" size={18} color="#FFD600" />
              <Text style={[styles.infoText, { color: textColor }]}>{card.number} ({card.expiry})</Text>
              <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('cards', idx)}><Feather name="edit" size={18} color="#FFD600" /></TouchableOpacity>
            </View>
          ))}
        </View>
        {/* Preferences Card */}
        <View style={[styles.card, { backgroundColor: cardBg }]}> 
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}><MaterialIcons name="settings" size={18} color="#FFD600" /> Preferences</Text>
            <TouchableOpacity style={styles.editBtn} onPress={() => openEdit('preferences')}><Feather name="edit" size={20} color="#FFD600" /></TouchableOpacity>
          </View>
          <View style={styles.infoRow}><MaterialIcons name="language" size={18} color="#2196F3" /><Text style={[styles.infoText, { color: textColor }]}>{user.language}</Text></View>
          <View style={styles.infoRow}><Ionicons name="notifications" size={18} color="#4CAF50" /><Text style={[styles.infoText, { color: textColor }]}>{user.notifications}</Text></View>
        </View>
        {/* Logout Card */}
        <TouchableOpacity style={[styles.card, styles.logoutCard]}>
          <View style={styles.infoRow}>
            <MaterialIcons name="logout" size={22} color="#F44336" />
            <Text style={styles.logoutText}>Logout</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      {/* Edit Modal */}
      <Modal visible={editModal.visible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? '#fff' : '#f5f6fa' }] }>
            <Text style={{ fontWeight: 'bold', fontSize: 18, color: textColor, marginBottom: 12 }}>Edit</Text>
            {/* Render form based on card */}
            {editModal.card === 'profile' && (
              <>
                <TextInput
                  value={editModal.values.name}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, name: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Name"
                  placeholderTextColor="#bbb"
                  autoFocus
                />
                <TextInput
                  value={editModal.values.email}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, email: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Email"
                  placeholderTextColor="#bbb"
                  keyboardType="email-address"
                />
              </>
            )}
            {editModal.card === 'personal' && (
              <>
                <TextInput
                  value={editModal.values.phone}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, phone: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Phone"
                  placeholderTextColor="#bbb"
                  keyboardType="phone-pad"
                  autoFocus
                />
                <TextInput
                  value={editModal.values.dob}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, dob: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Date of Birth"
                  placeholderTextColor="#bbb"
                />
                <TextInput
                  value={editModal.values.gender}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, gender: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Gender"
                  placeholderTextColor="#bbb"
                />
              </>
            )}
            {editModal.card === 'address' && (
              <TextInput
                value={editModal.values.address}
                onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, address: v } }))}
                style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                placeholder="Address"
                placeholderTextColor="#bbb"
                autoFocus
              />
            )}
            {editModal.card === 'savedAddresses' && (
              <TextInput
                value={editModal.values.address}
                onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, address: v } }))}
                style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                placeholder="Saved Address"
                placeholderTextColor="#bbb"
                autoFocus
              />
            )}
            {editModal.card === 'cards' && (
              <>
                <TextInput
                  value={editModal.values.number}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, number: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Card Number"
                  placeholderTextColor="#bbb"
                  autoFocus
                />
                <TextInput
                  value={editModal.values.name}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, name: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Cardholder Name"
                  placeholderTextColor="#bbb"
                />
                <TextInput
                  value={editModal.values.expiry}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, expiry: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Expiry (MM/YY)"
                  placeholderTextColor="#bbb"
                />
              </>
            )}
            {editModal.card === 'preferences' && (
              <>
                <TextInput
                  value={editModal.values.language}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, language: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Language"
                  placeholderTextColor="#bbb"
                  autoFocus
                />
                <TextInput
                  value={editModal.values.notifications}
                  onChangeText={v => setEditModal(m => ({ ...m, values: { ...m.values, notifications: v } }))}
                  style={{ borderWidth: 1, borderColor: '#FFD600', borderRadius: 8, padding: 10, marginBottom: 12, color: textColor }}
                  placeholder="Notifications"
                  placeholderTextColor="#bbb"
                />
              </>
            )}
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <TouchableOpacity onPress={closeEdit} style={{ marginRight: 16 }}><Text style={{ color: '#F44336', fontWeight: 'bold' }}>Cancel</Text></TouchableOpacity>
              <TouchableOpacity onPress={saveEdit}><Text style={{ color: '#2196F3', fontWeight: 'bold' }}>Save</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Navbar active="Profile" />
    </View>
  );
};

const styles = StyleSheet.create({
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 16,
    paddingBottom: 0,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 16,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  profileHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 8,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardTitle: {
    color: '#0a2342',
    fontSize: 17,
    fontWeight: 'bold',
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    backgroundColor: '#F5F6FA',
    borderRadius: 32,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 0,
  },
  editBtn: {
    padding: 6,
    borderRadius: 16,
  },
  profileName: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'left',
    marginTop: 2,
  },
  profileEmail: {
    color: '#666',
    fontSize: 14,
    textAlign: 'left',
    marginBottom: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    color: '#0a2342',
    fontSize: 15,
    marginLeft: 10,
  },
  logoutCard: {
    backgroundColor: '#F44336',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    width: '85%',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
});

export default Profile;
