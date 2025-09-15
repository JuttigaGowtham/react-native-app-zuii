import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';

const LoadingScreen = () => {
  const router = useRouter();
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const cursorAnim = useRef(new Animated.Value(1)).current;
  
  const title = 'ZUII';
  const letterAnims = useRef(title.split('').map(() => new Animated.Value(0))).current;

  useEffect(() => {
    // Start fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    // Blinking cursor animation
    const cursorBlink = Animated.loop(
      Animated.sequence([
        Animated.timing(cursorAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(cursorAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    cursorBlink.start();

    // Letter by letter animation
    const interval = setInterval(() => {
      if (currentIndex < title.length) {
        setDisplayText(prev => prev + title[currentIndex]);
        
        // Animate the current letter
        Animated.sequence([
          Animated.timing(letterAnims[currentIndex], {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(letterAnims[currentIndex], {
            toValue: 0.8,
            duration: 100,
            useNativeDriver: true,
          }),
          Animated.timing(letterAnims[currentIndex], {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }),
        ]).start();
        
        setCurrentIndex(prev => prev + 1);
      } else {
        clearInterval(interval);
        // Navigate to welcome page after animation completes
        setTimeout(() => {
          router.replace('./welcome');
        }, 1000);
      }
    }, 300);

    return () => {
      clearInterval(interval);
      cursorBlink.stop();
    };
  }, [currentIndex, router, fadeAnim, cursorAnim, letterAnims]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.titleContainer}>
        {title.split('').map((letter, index) => (
          <Animated.Text
            key={index}
            style={[
              styles.letter,
              {
                opacity: index < currentIndex ? letterAnims[index] : 0,
                transform: [
                  {
                    scale: index < currentIndex ? letterAnims[index] : 0,
                  },
                ],
              },
            ]}
          >
            {letter}
          </Animated.Text>
        ))}
        <Animated.View 
          style={[
            styles.cursor, 
            { 
              opacity: cursorAnim,
              transform: [{ scaleX: cursorAnim }]
            }
          ]} 
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a2342',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  letter: {
    color: '#FFD600',
    fontSize: 48,
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
  cursor: {
    width: 4,
    height: 48,
    backgroundColor: '#FFD600',
    marginLeft: 4,
  },
});

export default LoadingScreen;
