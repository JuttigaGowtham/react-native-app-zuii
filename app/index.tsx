import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/welcome');
    }, 2000); // 2 seconds delay
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ZUII</Text>
      <ActivityIndicator size="large" color="#FFD600" style={{ marginTop: 24 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a2342',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFD600',
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
});
