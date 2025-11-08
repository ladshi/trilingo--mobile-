import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Image } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import LessonScreen from '../screens/LessonScreen';
import ProfileScreen from '../screens/ProfileScreen';
import VideosScreen from '../screens/VideosScreen';
import SongsScreen from '../screens/SongsScreen';
import StoriesScreen from '../screens/StoriesScreen';
import ActivitiesScreen from '../screens/ActivitiesScreen';

// Create both tab and stack navigators
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Tab Navigator - includes only Home, Lessons, and Profile
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let imageSource;

          if (route.name === 'Home') {
            imageSource = require('../../assets/home.webp');
          } else if (route.name === 'Lessons') {
            imageSource = require('../../assets/lessons.png');
          } else if (route.name === 'Profile') {
            imageSource = require('../../assets/profile.png');
          }

          // Display images clearly without tinting
          return <Image source={imageSource} style={{ width: size, height: size }} />;
        },
        tabBarActiveTintColor: '#43BCCD',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Lessons" component={LessonScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Main App Navigator - combines tab navigator with all feature screens
export default function AppNavigator() {
  return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="Videos" component={VideosScreen} />
        <Stack.Screen name="Songs" component={SongsScreen} />
        <Stack.Screen name="Stories" component={StoriesScreen} />
        <Stack.Screen name="Activities" component={ActivitiesScreen} />
      </Stack.Navigator>
  );
}