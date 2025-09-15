import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import Navbar from './navbar';
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const walletData = {
  balance: 1250.75,
  currency: '₹',
  rewards: 450,
  savings: 320.50,
  recentTransactions: [
    {
      id: 1,
      type: 'credit',
      amount: 500,
      description: 'Added Money',
      date: 'Today, 2:30 PM',
      icon: 'account-balance-wallet',
      category: 'wallet'
    },
    {
      id: 2,
      type: 'debit',
      amount: 150,
      description: 'Bus Booking - Bangalore to Chennai',
      date: 'Yesterday, 10:15 AM',
      icon: 'directions-bus',
      category: 'transport'
    },
    {
      id: 3,
      type: 'credit',
      amount: 75,
      description: 'Cashback Reward',
      date: '2 days ago',
      icon: 'card-giftcard',
      category: 'reward'
    },
    {
      id: 4,
      type: 'debit',
      amount: 200,
      description: 'Parcel Delivery - Mumbai to Delhi',
      date: '3 days ago',
      icon: 'local-shipping',
      category: 'parcel'
    },
    {
      id: 5,
      type: 'debit',
      amount: 80,
      description: 'Car Pool - Hyderabad to Bangalore',
      date: '1 week ago',
      icon: 'car-side',
      category: 'transport'
    }
  ]
};

const quickActions = [
  { title: 'Add Money', icon: 'add', color: '#4CAF50' },
  { title: 'Send Money', icon: 'send', color: '#2196F3' },
  { title: 'Pay Bills', icon: 'receipt', color: '#FF9800' },
  { title: 'Recharge', icon: 'phone-android', color: '#9C27B0' }
];

const Wallet = () => {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const getTransactionIcon = (icon: string) => {
    switch (icon) {
      case 'directions-bus':
        return <MaterialIcons name="directions-bus" size={24} color="#0a2342" />;
      case 'local-shipping':
        return <MaterialIcons name="local-shipping" size={24} color="#0a2342" />;
      case 'car-side':
        return <FontAwesome5 name="car-side" size={24} color="#0a2342" />;
      case 'card-giftcard':
        return <MaterialIcons name="card-giftcard" size={24} color="#0a2342" />;
      case 'account-balance-wallet':
        return <MaterialIcons name="account-balance-wallet" size={24} color="#0a2342" />;
      default:
        return <MaterialIcons name="account-balance-wallet" size={24} color="#0a2342" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'transport':
        return '#2196F3';
      case 'parcel':
        return '#FF9800';
      case 'reward':
        return '#4CAF50';
      case 'wallet':
        return '#9C27B0';
      default:
        return '#666';
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.title}>Wallet</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <MaterialIcons name="notifications" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Text style={styles.balanceLabel}>Total Balance</Text>
            <TouchableOpacity style={styles.eyeButton}>
              <MaterialIcons name="visibility" size={20} color="white" />
            </TouchableOpacity>
          </View>
          <Text style={styles.balanceAmount}>
            {walletData.currency}{walletData.balance.toLocaleString()}
          </Text>
          <View style={styles.balanceStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{walletData.currency}{walletData.savings}</Text>
              <Text style={styles.statLabel}>Savings</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{walletData.rewards}</Text>
              <Text style={styles.statLabel}>Rewards</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionLabel}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionCard}>
                <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                  <MaterialIcons name={action.icon} size={24} color="white" />
                </View>
                <Text style={styles.actionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Spending Analytics */}
        <View style={styles.analyticsContainer}>
          <View style={styles.analyticsHeader}>
            <Text style={styles.sectionLabel}>Spending Analytics</Text>
            <View style={styles.periodSelector}>
              <TouchableOpacity 
                style={[styles.periodButton, selectedPeriod === 'week' && styles.selectedPeriod]}
                onPress={() => setSelectedPeriod('week')}
              >
                <Text style={[styles.periodText, selectedPeriod === 'week' && styles.selectedPeriodText]}>Week</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.periodButton, selectedPeriod === 'month' && styles.selectedPeriod]}
                onPress={() => setSelectedPeriod('month')}
              >
                <Text style={[styles.periodText, selectedPeriod === 'month' && styles.selectedPeriodText]}>Month</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.periodButton, selectedPeriod === 'year' && styles.selectedPeriod]}
                onPress={() => setSelectedPeriod('year')}
              >
                <Text style={[styles.periodText, selectedPeriod === 'year' && styles.selectedPeriodText]}>Year</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.analyticsCards}>
            <View style={styles.analyticsCard}>
              <MaterialIcons name="trending-up" size={24} color="#4CAF50" />
              <Text style={styles.analyticsValue}>₹2,450</Text>
              <Text style={styles.analyticsLabel}>Total Spent</Text>
            </View>
            <View style={styles.analyticsCard}>
              <MaterialIcons name="trending-down" size={24} color="#FF5722" />
              <Text style={styles.analyticsValue}>₹180</Text>
              <Text style={styles.analyticsLabel}>Avg/Day</Text>
            </View>
            <View style={styles.analyticsCard}>
              <MaterialIcons name="pie-chart" size={24} color="#FFD600" />
              <Text style={styles.analyticsValue}>65%</Text>
              <Text style={styles.analyticsLabel}>Transport</Text>
            </View>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.sectionLabel}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          
          {walletData.recentTransactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionLeft}>
                <View style={[styles.transactionIcon, { backgroundColor: getCategoryColor(transaction.category) + '20' }]}>
                  {getTransactionIcon(transaction.icon)}
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'credit' ? styles.creditAmount : styles.debitAmount
                ]}>
                  {transaction.type === 'credit' ? '+' : '-'}{walletData.currency}{transaction.amount}
                </Text>
                <View style={[
                  styles.transactionType,
                  { backgroundColor: transaction.type === 'credit' ? '#4CAF50' : '#FF5722' }
                ]}>
                  <Text style={styles.transactionTypeText}>
                    {transaction.type === 'credit' ? 'Credit' : 'Debit'}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Offers Section */}
        <View style={styles.offersContainer}>
          <Text style={styles.sectionLabel}>Wallet Offers</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.offersScroll}>
            <View style={styles.offerCard}>
              <View style={styles.offerContent}>
                <Text style={styles.offerTitle}>Add ₹500</Text>
                <Text style={styles.offerSubtitle}>Get ₹50 Cashback</Text>
                <TouchableOpacity style={styles.offerButton}>
                  <Text style={styles.offerButtonText}>Add Now</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.offerIcon}>
                <MaterialIcons name="card-giftcard" size={40} color="#FFD600" />
              </View>
            </View>
            
            <View style={styles.offerCard}>
              <View style={styles.offerContent}>
                <Text style={styles.offerTitle}>First Recharge</Text>
                <Text style={styles.offerSubtitle}>20% Extra</Text>
                <TouchableOpacity style={styles.offerButton}>
                  <Text style={styles.offerButtonText}>Recharge</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.offerIcon}>
                <MaterialIcons name="phone-android" size={40} color="#FFD600" />
              </View>
            </View>
          </ScrollView>
        </View>
      </ScrollView>
      <Navbar active="Wallet" />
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
  notificationButton: {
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
  balanceCard: {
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
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    fontSize: 16,
    color: '#666',
  },
  eyeButton: {
    padding: 4,
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 16,
  },
  balanceStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#f0f0f0',
  },
  quickActionsContainer: {
    marginBottom: 24,
  },
  sectionLabel: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
    marginLeft: 20,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  actionCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    width: '47%',
    height: 100,
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: '#0a2342',
    fontWeight: '600',
    textAlign: 'center',
  },
  analyticsContainer: {
    marginBottom: 24,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 4,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  selectedPeriod: {
    backgroundColor: '#FFD600',
  },
  periodText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
  },
  selectedPeriodText: {
    color: '#0a2342',
  },
  analyticsCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  analyticsCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  analyticsValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a2342',
    marginTop: 8,
  },
  analyticsLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  transactionsContainer: {
    marginBottom: 24,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  viewAllText: {
    color: '#FFD600',
    fontSize: 14,
    fontWeight: '600',
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a2342',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: '#666',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  creditAmount: {
    color: '#4CAF50',
  },
  debitAmount: {
    color: '#FF5722',
  },
  transactionType: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  transactionTypeText: {
    fontSize: 10,
    color: 'white',
    fontWeight: '600',
  },
  offersContainer: {
    marginBottom: 80,
  },
  offersScroll: {
    paddingLeft: 16,
  },
  offerCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    width: 200,
    height: 120,
    marginRight: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  offerContent: {
    flex: 1,
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a2342',
    marginBottom: 4,
  },
  offerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  offerButton: {
    backgroundColor: '#FFD600',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  offerButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0a2342',
  },
  offerIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0a2342',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Wallet;
