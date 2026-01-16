import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router'
import React, { FunctionComponent } from 'react'
import 'react-native-gesture-handler';
import {authService} from '@/services/authService'
import {Alert, TouchableOpacity} from 'react-native'
import { useTheme } from '@/context/ThemeContext';

const RootLayout: FunctionComponent = () => {
  const { isDarkMode } = useTheme();

  const handleLogout = () => {
    Alert.alert("Uitloggen", "Weet je zeker dat je wilt uitloggen?", [
      { text: "Annuleren", style: "cancel" },
      {
        text: "Log uit",
        style: "destructive",
        onPress: async () => {
          await authService.logout();
        }
      }
    ]);
  };

  return (
    <Tabs screenOptions={{
      tabBarStyle: {
        backgroundColor: isDarkMode ? '#1e293b' : '#fff',
        borderTopColor: isDarkMode ? '#334155' : '#e2e8f0',
      },
      tabBarActiveTintColor: isDarkMode ? '#60a5fa' : '#3b82f6',
      tabBarInactiveTintColor: isDarkMode ? '#94a3b8' : '#64748b',
      headerStyle: {
        backgroundColor: isDarkMode ? '#1e293b' : '#fff',
      },
      headerTitleStyle: {
        color: isDarkMode ? '#f1f5f9' : '#1e293b',
      },
      headerRight: () => (
        <TouchableOpacity onPress={handleLogout} style={{ marginRight: 15 }}>
          <Ionicons name="log-out-outline" size={24} color="#ef4444" />
        </TouchableOpacity>
      ),
    }}>
      <Tabs.Screen
        name="home/index"
        options={{
          title: 'Mijn Reizen',
          tabBarIcon: ({ color }) => <Ionicons name="briefcase" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="destinations/index"
        options={{
          title: 'Ontdekken',
          tabBarIcon: ({ color }) => <Ionicons name="airplane" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="destinations/[id]"
        options={{
          href: null,
          headerTitle: 'Reis Details',
          headerShown: true,
        }}
      />

      <Tabs.Screen
        name="settings/index"
        options={{
          title: 'Instellingen',
          tabBarIcon: ({ color }) => <Ionicons name="settings-outline" size={24} color={color} />,
        }}
      />
    </Tabs>
  )
}
export default RootLayout
