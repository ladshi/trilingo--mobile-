import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Animated, Easing } from 'react-native';
import BrandHeader from '../components/BrandHeader';

type LoadingScreenProps = {
  onFinish: () => void;
};

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  const [progress] = useState(new Animated.Value(0));

  useEffect(() => {
    const loadData = async () => {
      try {
        // Simulate loading data (e.g., user preferences, app settings, etc.)
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // In a real app, you might load other data here
        // For example:
        // const userData = await loadUserData();
        // const appSettings = await loadAppSettings();
        
        onFinish();
      } catch (error) {
        console.error('Error during app initialization:', error);
        onFinish();
      }
    };

    // Animate the progress bar
    Animated.timing(progress, {
      toValue: 1,
      duration: 3000,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start();

    loadData();
  }, [onFinish, progress]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <BrandHeader title="Trilingo" subtitle="Learning Languages Made Fun" />
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#43BCCD" />
        <Text style={styles.loadingText}>Loading...</Text>
        <View style={styles.progressBarContainer}>
          <Animated.View style={[styles.progressBar, { width }]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: '#2C3E50',
    fontWeight: '500',
    marginBottom: 30,
  },
  progressBarContainer: {
    height: 4,
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#43BCCD',
  },
});

export default LoadingScreen;