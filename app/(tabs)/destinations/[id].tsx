import React, { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from 'expo-router'
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Alert, Image, ActivityIndicator, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { tripService } from '@/services/tripService';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { weatherService } from '@/services/weatherService';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Location from 'expo-location'
import * as ImagePicker from 'expo-image-picker'
import {PermissionStatus} from 'expo-modules-core'
import {useTheme} from '@/context/ThemeContext'
import {getWeatherDisplay} from '@/utils/weatherUtils'

export default function DestinationDetail() {
  const { id, name } = useLocalSearchParams();
  const { user } = useAuth();
  const { isDarkMode } = useTheme();

  const isEditing = !!id && (id as string).length > 10;

  const [image, setImage] = useState<string | null>(null);
  const [locationText, setLocationText] = useState("Locatie ophalen...");
  const [weather, setWeather] = useState<{temp: number, description: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState<'start' | 'end' | null>(null);

  const theme = {
    background: isDarkMode ? '#0f172a' : '#f5f5f5',
    card: isDarkMode ? '#1e293b' : '#fff',
    text: isDarkMode ? '#f1f5f9' : '#333',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    inputBg: isDarkMode ? '#0f172a' : '#fafafa',
    border: isDarkMode ? '#334155' : '#ddd',
    placeholder: isDarkMode ? '#475569' : '#ccc',
  }

  useFocusEffect(
    useCallback(() => {
      if (!isEditing) {
        setFormData({
          budget: '',
          travelType: '',
          peopleCount: '',
          notes: '',
        })
        setImage(null)
        setStartDate(new Date())
        setEndDate(new Date())
      }
    }, [isEditing]),
  )

  const [formData, setFormData] = useState({
    budget: '',
    travelType: '',
    peopleCount: '',
    notes: ''
  });

  useEffect(() => {
    const fetchWeather = async () => {
      if (name) {
        try {
          const data = await weatherService.getWeatherByCity(name as string);
          setWeather(data);
        } catch (error) {
          console.error("Weer ophalen mislukt:", error);
        }
      }
    };
    void fetchWeather();
  }, [name]);

  useEffect(() => {
    if (isEditing) return
    const getLoc = async () => {
      try {
        const {status} = await Location.requestForegroundPermissionsAsync()
        if (status !== PermissionStatus.GRANTED) {
          setLocationText('Locatie toegang geweigerd')
          return
        }
        const location = await Location.getCurrentPositionAsync({accuracy: Location.Accuracy.Balanced})
        const [address] = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        })
        if (address) {
          const city = address.city || address.subregion || 'Onbekende stad'
          const country = address.country || ''
          setLocationText(`Gepland vanaf: ${city}, ${country}`)
        } else {
          setLocationText('Locatie gevonden, adres onbekend')
        }
      } catch (_error) {
        setLocationText('Locatie momenteel niet beschikbaar')
      }
    }
    void getLoc()
  }, [isEditing])

  const pickImage = async () => {
    const {status} = await ImagePicker.requestCameraPermissionsAsync()

    if (status !== PermissionStatus.GRANTED) {
      Alert.alert('Toegang geweigerd', "We hebben toegang tot je camera nodig om foto's te maken.")
      return
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    })

    if (!result.canceled) {
      setImage(result.assets[0].uri)
    }
  }

  useEffect(() => {
    const loadData = async () => {
      if (isEditing && id) {
        try {
          setLoading(true);
          const existingTrip = await tripService.getTripById(id as string);
          if (existingTrip) {
            setFormData({
              budget: existingTrip.budget ? existingTrip.budget.toString() : '',
              travelType: existingTrip.travelType || '',
              peopleCount: existingTrip.notes.match(/Gezelschap: (\d+)/)?.[1] || '',
              notes: existingTrip.notes || ''
            });
            if (existingTrip.startDate) setStartDate(new Date(existingTrip.startDate));
            if (existingTrip.endDate) setEndDate(new Date(existingTrip.endDate));
            if (existingTrip.imageUri) setImage(existingTrip.imageUri);
          }
        } catch (_error) {
          Alert.alert("Fout", "Kon de bestaande reisgegevens niet ophalen.");
        } finally {
          setLoading(false);
        }
      }
    };
    void loadData();
  }, [id, isEditing]);

  const onDateChange = (_event: object, selectedDate?: Date) => {
    setShowPicker(null);
    if (selectedDate) {
      if (showPicker === 'start') {
        setStartDate(selectedDate);
        if (selectedDate > endDate) setEndDate(selectedDate);
      } else {
        setEndDate(selectedDate);
      }
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const tripData = {
        userId: user.uid,
        destinationName: (name as string) || 'Onbekende bestemming',
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        budget: Number(formData.budget),
        travelType: formData.travelType,
        notes: isEditing
          ? formData.notes
          : `Locatie: ${locationText} | Weer: ${weather ? weather.temp : '?'}°C | ${formData.notes}`,
      }
      if (isEditing) {
        await tripService.updateTrip(id as string, tripData)
      } else {
        await tripService.createTrip(tripData)
      }
      setFormData({budget: '', travelType: '', peopleCount: '', notes: ''})
      setImage(null)
      setStartDate(new Date())
      setEndDate(new Date())

      router.replace('/(tabs)/home')
    } catch (_error) {
      Alert.alert('Fout', 'Opslaan mislukt.')
    } finally {
      setLoading(false)
    }
  };

  return (
    <ScrollView key={id ? `edit-${String(id)}` : `new-${String(name)}`} style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        {isEditing ? `Reis naar ${name as string} aanpassen` : `Reis naar ${name as string || id as string} plannen`}
      </Text>

      {!isEditing && (
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={14} color="#3b82f6" />
          <Text style={[styles.locationText, { color: theme.subText }]}>{locationText}</Text>
        </View>
      )}

      {weather && (() => {
        const display = getWeatherDisplay(weather.description, theme.subText);

        return (
        <View style={[styles.weatherContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name={display.name} size={20} color={display.color} />
          <Text style={[styles.weatherText, { color: theme.text }]}>
            Huidig weer: {weather.temp}°C, {weather.description}
          </Text>
        </View>
        );
      })()}

      <View style={[styles.form, { backgroundColor: theme.card, shadowColor: isDarkMode ? '#000' : '#ccc' }]}>
        <TouchableOpacity style={styles.cameraButton} onPress={pickImage}>
          <Text style={styles.cameraButtonText}>{image ? "Foto wijzigen" : "Foto van ticket"}</Text>
        </TouchableOpacity>

        {image && <Image source={{ uri: image }} style={styles.previewImage} />}

        <Text style={[styles.label, { color: theme.text }]}>Startdatum</Text>
        <TouchableOpacity
          style={[styles.dateDisplay, { backgroundColor: theme.inputBg, borderColor: theme.border }]}
          onPress={() => setShowPicker('start')}
        >
          <Ionicons name="calendar-outline" size={20} color={theme.subText} />
          <Text style={[styles.dateDisplayText, { color: theme.text }]}>{startDate.toLocaleDateString('nl-NL')}</Text>
        </TouchableOpacity>

        <Text style={[styles.label, { color: theme.text }]}>Einddatum</Text>
        <TouchableOpacity
          style={[styles.dateDisplay, { backgroundColor: theme.inputBg, borderColor: theme.border }]}
          onPress={() => setShowPicker('end')}
        >
          <Ionicons name="calendar-outline" size={20} color={theme.subText} />
          <Text style={[styles.dateDisplayText, { color: theme.text }]}>{endDate.toLocaleDateString('nl-NL')}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={showPicker === 'start' ? startDate : endDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            themeVariant={isDarkMode ? 'dark' : 'light'}
            minimumDate={showPicker === 'end' ? startDate : new Date()}
          />
        )}

        <View style={styles.row}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={[styles.label, { color: theme.text }]}>Budget (€)</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]}
              value={formData.budget}
              keyboardType="numeric"
              placeholder="1200"
              placeholderTextColor={theme.placeholder}
              onChangeText={(t) => setFormData({...formData, budget: t.replace(/[^0-9]/g, '')})}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.label, { color: theme.text }]}>Personen</Text>
            <TextInput
              style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]}
              value={formData.peopleCount}
              keyboardType="numeric"
              placeholder="2"
              placeholderTextColor={theme.placeholder}
              onChangeText={(text) => setFormData({...formData, peopleCount: text})}
            />
          </View>
        </View>

        <Text style={[styles.label, { color: theme.text }]}>Vervoerstype</Text>
        <TextInput
          style={[styles.input, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]}
          value={formData.travelType}
          placeholder="Vliegtuig, trein..."
          placeholderTextColor={theme.placeholder}
          onChangeText={(text) => setFormData({...formData, travelType: text})}
        />

        <Text style={[styles.label, { color: theme.text }]}>Notities</Text>
        <TextInput
          style={[styles.input, styles.textArea, { backgroundColor: theme.inputBg, borderColor: theme.border, color: theme.text }]}
          value={formData.notes}
          multiline
          placeholder="Wat wil je zeker doen?"
          placeholderTextColor={theme.placeholder}
          onChangeText={(text) => setFormData({...formData, notes: text})}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>{isEditing ? "Wijzigingen Opslaan" : "Reis Opslaan"}</Text>}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  locationContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, paddingHorizontal: 5 },
  locationText: { fontSize: 13, marginLeft: 5, fontStyle: 'italic' },
  form: { padding: 15, borderRadius: 10, elevation: 3, marginBottom: 30 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 5 },
  input: { borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 15, fontSize: 16 },
  dateDisplay: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 15 },
  dateDisplayText: { marginLeft: 10, fontSize: 16 },
  row: { flexDirection: 'row' },
  textArea: { height: 80, textAlignVertical: 'top' },
  cameraButton: { backgroundColor: '#10b981', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  cameraButtonText: { color: '#fff', fontWeight: 'bold' },
  previewImage: { width: '100%', height: 180, borderRadius: 8, marginBottom: 15 },
  saveButton: { backgroundColor: '#3b82f6', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  saveButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  weatherContainer: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 8, marginBottom: 15, borderWidth: 1, alignSelf: 'flex-start' },
  weatherText: { marginLeft: 8, fontSize: 14, fontWeight: '500' },
});