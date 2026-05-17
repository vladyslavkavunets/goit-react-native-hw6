import React, { useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SCREENS } from '../constants/screens';
import { ThemeContext } from '../context/ThemeContext';
import { HomeScreen } from '../screens/HomeScreen';
import { CartScreen } from '../screens/CartScreen';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  const { colors } = useContext(ThemeContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = route.name === SCREENS.HOME ? (focused ? 'home' : 'home-outline') : (focused ? 'cart' : 'cart-outline');
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={SCREENS.HOME} component={HomeScreen} options={{ title: 'Головна' }} />
      <Tab.Screen name={SCREENS.CART} component={CartScreen} options={{ title: 'Кошик' }} />
    </Tab.Navigator>
  );
};