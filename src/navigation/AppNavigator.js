import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStackNavigator from './HomeStackNavigator';
import FavoritesStackNavigator from './FavoritesStackNavigator';
import AddItemScreen from '../screens/AddItemScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0b7285',
        tabBarInactiveTintColor: '#6c757d',
        tabBarStyle: { paddingBottom: 4, height: 60 },
        tabBarIcon: ({ color, size }) => {
          let name = 'ellipse';
          if (route.name === 'Home') name = 'home-outline';
          if (route.name === 'Favorites') name = 'heart-outline';
          if (route.name === 'Add') name = 'add-circle-outline';
          return <Ionicons name={name} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Favorites" component={FavoritesStackNavigator} />
      <Tab.Screen name="Add" component={AddItemScreen} />
    </Tab.Navigator>
  );
}
