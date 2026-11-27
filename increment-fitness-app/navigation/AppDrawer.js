import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import MainTabs from './MainTabs';
import SettingsScreen from '../screens/SettingsScreen';
import { COLORS } from '../constants/theme';

const Drawer = createDrawerNavigator();

export default function AppDrawer({ onLogout }) {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.surface,
          shadowColor: 'transparent',
          elevation: 0,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.border,
        },
        headerTintColor: COLORS.navy,
        headerTitleStyle: {
          fontWeight: '800',
          fontSize: 18,
        },
        drawerActiveTintColor: COLORS.primaryDark,
        drawerActiveBackgroundColor: COLORS.primaryLight,
        drawerInactiveTintColor: COLORS.textSecondary,
        drawerLabelStyle: {
          fontWeight: '600',
          fontSize: 15,
        },
      }}
    >
      <Drawer.Screen
        name="Sections"
        options={{
          title: 'Increment Fitness',
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      >
        {() => <MainTabs onLogout={onLogout} />}
      </Drawer.Screen>
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}
