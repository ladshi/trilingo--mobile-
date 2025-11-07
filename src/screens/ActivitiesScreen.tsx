import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ActivitiesScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activities Screen</Text>
      <Text style={styles.subtitle}>Engage in educational activities here</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7F8C8D',
  },
});

export default ActivitiesScreen;