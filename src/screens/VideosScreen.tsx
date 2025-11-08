import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const VideosScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Educational Videos</Text>
          <Text style={styles.headerSubtitle}>Learn through engaging content</Text>
        </View>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.videoItem}>
          <View style={styles.thumbnail}>
            <Text style={styles.thumbnailText}>Video 1</Text>
          </View>
          <Text style={styles.videoTitle}>Introduction to Learning</Text>
          <Text style={styles.videoDescription}>Get started with our educational content</Text>
        </View>
        
        <View style={styles.videoItem}>
          <View style={styles.thumbnail}>
            <Text style={styles.thumbnailText}>Video 2</Text>
          </View>
          <Text style={styles.videoTitle}>Advanced Concepts</Text>
          <Text style={styles.videoDescription}>Deep dive into complex topics</Text>
        </View>
        
        <View style={styles.videoItem}>
          <View style={styles.thumbnail}>
            <Text style={styles.thumbnailText}>Video 3</Text>
          </View>
          <Text style={styles.videoTitle}>Fun Learning Activities</Text>
          <Text style={styles.videoDescription}>Interactive educational content</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#43BCCD',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  videoItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  thumbnail: {
    height: 150,
    backgroundColor: '#6A8EFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  thumbnailText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 5,
  },
  videoDescription: {
    fontSize: 14,
    color: '#7F8C8D',
  },
});

export default VideosScreen;