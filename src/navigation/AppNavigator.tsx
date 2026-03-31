import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, View, StyleSheet } from 'react-native';
import { COLORS } from '../data/theme';

import HomeScreen from '../screens/HomeScreen';
import RouteResultsScreen from '../screens/RouteResultsScreen';
import MetroTrackerScreen from '../screens/MetroTrackerScreen';
import WalletScreen from '../screens/WalletScreen';
import BMTCTrackerScreen from '../screens/BMTCTrackerScreen';
import LiveTrafficScreen from '../screens/LiveTrafficScreen';
import CityEventsScreen from '../screens/CityEventsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    HOME: '⌂',
    METRO: 'M',
    BUS: 'B',
    WALLET: '₹',
  };

  return (
    <View style={styles.tabItem}>
      <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
        {icons[label] || '•'}
      </Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="RouteResults" component={RouteResultsScreen} />
      <Stack.Screen name="LiveTraffic" component={LiveTrafficScreen} />
      <Stack.Screen name="CityEvents" component={CityEventsScreen} />
      <Stack.Screen name="MetroTracker" component={MetroTrackerScreen} />
      <Stack.Screen name="BMTCTracker" component={BMTCTrackerScreen} />
    </Stack.Navigator>
  );
}

function MetroStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MetroMain" component={MetroTrackerScreen} />
    </Stack.Navigator>
  );
}

function BusStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BusMain" component={BMTCTrackerScreen} />
    </Stack.Navigator>
  );
}

function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WalletMain" component={WalletScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HOME"
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="HOME" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="METRO"
        component={MetroStack}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="METRO" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="BUS"
        component={BusStack}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="BUS" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="WALLET"
        component={WalletStack}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon label="WALLET" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.bg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
  },
  tabIcon: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.secondary,
    fontFamily: 'SpaceMono',
  },
  tabIconActive: {
    color: COLORS.primary,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.secondary,
    fontFamily: 'SpaceMono',
    letterSpacing: 1,
    marginTop: 4,
  },
  tabLabelActive: {
    color: COLORS.primary,
  },
  activeIndicator: {
    width: 20,
    height: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 1,
    marginTop: 4,
  },
});
