import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import * as SplashScreen from 'expo-splash-screen';
import { LuxuryDark } from '../theme';
import { ActivityDetailModal } from '../components/modals/ActivityDetailModal';
import { CreateActivityModal } from '../components/modals/CreateActivityModal';
import { View, StyleSheet, Platform } from 'react-native';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <View style={styles.outerContainer}>
      {/* Centered Device Wrapper for desktop web / full width for native mobile */}
      <View style={styles.appShell}>
        <StatusBar style="light" />
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: LuxuryDark.tabBarBg,
              borderTopColor: 'rgba(255, 255, 255, 0.08)',
              borderTopWidth: 1,
              height: 64,
              paddingBottom: 10,
              paddingTop: 8,
            },
            tabBarActiveTintColor: '#FFFFFF',
            tabBarInactiveTintColor: LuxuryDark.textMuted,
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '700',
              letterSpacing: 0.2,
            },
          }}>
          <Tabs.Screen
            name="index"
            options={{
              title: 'Discover',
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? 'compass' : 'compass-outline'}
                  size={22}
                  color={focused ? '#818CF8' : color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="explore"
            options={{
              title: 'Hotspots',
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? 'flame' : 'flame-outline'}
                  size={22}
                  color={focused ? '#FF9500' : color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="connections"
            options={{
              title: 'Connections',
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? 'chatbubbles' : 'chatbubbles-outline'}
                  size={22}
                  color={focused ? '#00D2FF' : color}
                />
              ),
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
              title: 'Profile',
              tabBarIcon: ({ color, focused }) => (
                <Ionicons
                  name={focused ? 'person' : 'person-outline'}
                  size={22}
                  color={focused ? '#FF2E63' : color}
                />
              ),
            }}
          />
        </Tabs>

        {/* Global Modals */}
        <ActivityDetailModal />
        <CreateActivityModal />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#020305',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appShell: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 480 : undefined,
    backgroundColor: LuxuryDark.background,
    // Add subtle phone frame shadow on desktop web
    ...Platform.select({
      web: {
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: 25,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
      },
      default: {},
    }),
  },
});
