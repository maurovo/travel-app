import React, { useEffect, useState } from 'react';
import {ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import { router } from 'expo-router';
import { Destination } from '@/types/destination';
import { weatherService } from '@/services/weatherService';
import {useTheme} from '@/context/ThemeContext'
import {Ionicons} from '@expo/vector-icons'
import {getWeatherDisplay} from '@/utils/weatherUtils'

interface Props {
  item: Destination;
}

export const DestinationCard = ({item}: Props) => {
  const [weather, setWeather] = useState<{temp: number; description: string} | null>(null)
  const [loadingWeather, setLoadingWeather] = useState(true)
  const {isDarkMode} = useTheme()
  const {unit} = useTheme()

  const theme = {
    card: isDarkMode ? '#1e293b' : '#ffffff',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    border: isDarkMode ? '#334155' : '#e2e8f0',
    badge: isDarkMode ? '#0f172a' : '#f8fafc',
    badgeText: isDarkMode ? '#fbbf24' : '#d97706',
  }

  useEffect(() => {
    const fetchWeather = async () => {
      setLoadingWeather(true)
      try {
        const data = await weatherService.getWeatherByCity(item.name)
        setWeather(data)
      } catch (error) {
        console.error(`Fout voor ${item.name}:`, error)
      } finally {
        setLoadingWeather(false)
      }
    }
    void fetchWeather()
  }, [item.name])

  const weatherDisplay = weather ? getWeatherDisplay(weather.description, theme.subText) : null

  const formatTemp = (tempC: number) => {
    if (unit === 'F') {
      return Math.round((tempC * 9) / 5 + 32) + '°F'
    }
    return Math.round(tempC) + '°C'
  }

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.border,
          borderWidth: isDarkMode ? 1 : 0,
        },
      ]}
      onPress={() =>
        router.push({
          pathname: '/destinations/[id]',
          params: {id: item.id, name: item.name},
        })
      }>
      <Image source={{uri: item.image}} style={styles.image} />

      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={[styles.name, {color: theme.text}]}>{item.name}</Text>

          {!loadingWeather && weather && weatherDisplay && (
            <View style={[styles.weatherBadge, {backgroundColor: theme.badge}]}>
              <Ionicons name={weatherDisplay.name} size={16} color={weatherDisplay.color} />
              <Text style={[styles.weatherText, {color: theme.text}]}>
                {`${formatTemp(weather.temp)} - ${weather.description}`}
              </Text>
            </View>
          )}
          {loadingWeather && <ActivityIndicator size="small" color="#3b82f6" />}
        </View>

        <Text style={[styles.description, {color: theme.subText}]} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    marginBottom: 25,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 4},
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
    gap: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
  },
  weatherBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
  },
  weatherText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
})