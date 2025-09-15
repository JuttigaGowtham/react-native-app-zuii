import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';

// Enhanced seat layout with driver cabin and last row
const seatLayout = [
  // Driver cabin row (2 seats)
  [null, null, 'D1', 'D2'],
  // Main seating rows (2+2 layout)
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
  [17, 18, 19, 20],
  [21, 22, 23, 24],
  [25, 26, 27, 28],
  // Last row (3 seats)
  [29, 30, 31, null],
];
// Example booked seats
const bookedSeats = [3, 7, 10, 15, 22, 27];
// Female reserved seats (for safety)
const femaleSeats = [1, 2, 5, 6, 9, 10, 13, 14, 17, 18, 21, 22, 25, 26, 29, 30];

const SelectSeatBus = () => {
  const [selected, setSelected] = useState<(number | string)[]>([]);

  const toggleSeat = (seat: number | string) => {
    if (typeof seat === 'number' && bookedSeats.includes(seat)) return;
    setSelected(sel =>
      sel.includes(seat) ? sel.filter(s => s !== seat) : [...sel, seat]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0a2342' }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <FontAwesome5 name="bus" size={28} color="#FFD600" style={{ marginRight: 8 }} />
          <Text style={styles.title}>Select Seat</Text>
        </View>
        {/* Seat Grid */}
        <View style={styles.seatGrid}>
          {seatLayout.map((row, rowIdx) => (
            <View key={rowIdx} style={styles.seatRow}>
              {row.map((seat, seatIdx) => {
                if (seat === null) {
                  return <View key={`empty-${rowIdx}-${seatIdx}`} style={styles.emptySeat} />;
                }
                
                const isBooked = typeof seat === 'number' && bookedSeats.includes(seat);
                const isSelected = selected.includes(seat);
                const isFemaleSeat = typeof seat === 'number' && femaleSeats.includes(seat);
                const isDriverSeat = typeof seat === 'string' && seat.startsWith('D');
                
                return (
                  <TouchableOpacity
                    key={seat}
                    style={[styles.seatBtn,
                      isBooked ? styles.seatBooked : 
                      isSelected ? styles.seatSelected : 
                      isFemaleSeat ? styles.seatFemale :
                      isDriverSeat ? styles.seatDriver :
                      styles.seatAvailable
                    ]}
                    disabled={isBooked}
                    onPress={() => toggleSeat(seat)}
                  >
                    <MaterialIcons 
                      name="event-seat" 
                      size={22} 
                      color={isBooked ? '#bbb' : isSelected ? '#0a2342' : '#0a2342'} 
                    />
                    <Text style={[styles.seatNum, isDriverSeat && styles.driverSeatText]}>{seat}</Text>
                    {isFemaleSeat && <Text style={styles.femaleIcon}>♀</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
        {/* Legend */}
        <View style={styles.legendRow}>
          <View style={[styles.legendBox, { backgroundColor: 'white', borderColor: '#0a2342' }]} />
          <Text style={styles.legendText}>Available</Text>
          <View style={[styles.legendBox, { backgroundColor: '#FFD600', borderColor: '#FFD600' }]} />
          <Text style={styles.legendText}>Selected</Text>
          <View style={[styles.legendBox, { backgroundColor: '#bbb', borderColor: '#bbb' }]} />
          <Text style={styles.legendText}>Booked</Text>
          <View style={[styles.legendBox, { backgroundColor: '#FF69B4', borderColor: '#FF69B4' }]} />
          <Text style={styles.legendText}>Female</Text>
          <View style={[styles.legendBox, { backgroundColor: '#4CAF50', borderColor: '#4CAF50' }]} />
          <Text style={styles.legendText}>Driver</Text>
        </View>

        {/* Seat Selection Details */}
        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Seat Selection Details</Text>
          <View style={styles.detailRow}>
            <MaterialIcons name="event-seat" size={20} color="#FFD600" />
            <Text style={styles.detailText}>Selected Seats: {selected.length > 0 ? selected.join(', ') : 'None'}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="attach-money" size={20} color="#FFD600" />
            <Text style={styles.detailText}>Total Cost: ₹{selected.length * 850}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="info" size={20} color="#2196F3" />
            <Text style={styles.detailText}>Female seats are reserved for women's safety</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="warning" size={20} color="#FF9800" />
            <Text style={styles.detailText}>Driver seats (D1, D2) are for staff only</Text>
          </View>
        </View>
      </ScrollView>
      {/* Proceed to Payment Button */}
      <TouchableOpacity 
        style={styles.proceedBtn}
        onPress={() => router.push('/payment')}
      >
        <MaterialIcons name="payment" size={22} color="#0a2342" />
        <Text style={styles.proceedText}>Proceed to Payment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  seatGrid: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  seatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  seatBtn: {
    width: 54,
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
    borderWidth: 2,
  },
  seatAvailable: {
    backgroundColor: 'white',
    borderColor: '#0a2342',
  },
  seatSelected: {
    backgroundColor: '#FFD600',
    borderColor: '#FFD600',
  },
  seatBooked: {
    backgroundColor: '#bbb',
    borderColor: '#bbb',
  },
  seatNum: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 2,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  legendBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    marginHorizontal: 8,
  },
  legendText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    marginRight: 12,
  },
  proceedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD600',
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 32,
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    minWidth: '80%',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  proceedText: {
    color: '#0a2342',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 10,
  },
  emptySeat: {
    width: 54,
    height: 54,
    marginHorizontal: 4,
  },
  seatFemale: {
    backgroundColor: '#FF69B4',
    borderColor: '#FF69B4',
  },
  seatDriver: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  driverSeatText: {
    fontSize: 11,
  },
  femaleIcon: {
    color: '#0a2342',
    fontSize: 12,
    fontWeight: 'bold',
    position: 'absolute',
    top: 2,
    right: 2,
  },
  detailsCard: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsTitle: {
    color: '#0a2342',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    color: '#0a2342',
    fontSize: 15,
    marginLeft: 10,
    flex: 1,
  },
});

export default SelectSeatBus;
