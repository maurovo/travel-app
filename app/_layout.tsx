import Ionicons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router'
import React, { FunctionComponent } from 'react'

const RootLayout: FunctionComponent = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        headerShown: false,
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({color, size}) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="destinations"
        options={{
          title: 'Destinations',
          tabBarIcon: ({color, size}) => <Ionicons name="airplane" size={size} color={color} />,
        }}
      />
    </Tabs>
  )
}
export default RootLayout
