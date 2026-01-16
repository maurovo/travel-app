import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, TextInput } from 'react-native';
import { tripService, Trip } from '@/services/tripService';
import { useAuth } from '@/context/AuthContext';
import { router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ReanimatedSwipeable from "react-native-gesture-handler/ReanimatedSwipeable"
import { useTheme } from '@/context/ThemeContext';

export default function MyTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'budget'>('date')
  const { user } = useAuth();
  const { isDarkMode } = useTheme();

  const theme = {
    background: isDarkMode ? '#0f172a' : '#f8fafc',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    emptyIcon: isDarkMode ? '#334155' : '#ccc',
    inputBg: isDarkMode ? '#1e293b' : '#fff',
    border: isDarkMode ? '#334155' : '#e2e8f0',
  }

  const filteredTrips = useMemo(() => {
    const result = trips.filter(trip => trip.destinationName.toLowerCase().includes(searchQuery.toLowerCase()))

    if (sortBy === 'date') {
      result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    } else if (sortBy === 'budget') {
      result.sort((a, b) => (b.budget || 0) - (a.budget || 0))
    }

    return result
  }, [trips, searchQuery, sortBy])

  useFocusEffect(
    useCallback(() => {
      if (user) {
       void loadTrips();
      }
    }, [user])
  );

  const loadTrips = async () => {
    if (!user) return;
    try {
      if (trips.length === 0) setLoading(true);

      const data = await tripService.getTripsByUser(user.uid);
      setTrips(data);
    } catch (_error) {
      Alert.alert("Fout", "Kon reizen niet laden.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      "Reis verwijderen",
      "Weet je zeker dat je deze reis wilt wissen?",
      [
        { text: "Annuleren", style: "cancel" },
        {
          text: "Verwijderen",
          style: "destructive",
          onPress: async () => {
            try {
              await tripService.deleteTrip(id);
              setTrips(trips.filter(t => t.id !== id));
            } catch (_error) {
              Alert.alert("Fout", "Verwijderen mislukt.");
            }
          }
        }
      ]
    );
  };

  const handleEdit = (trip: Trip) => {
    if (!trip.id) return;

    router.push({
      pathname: "/(tabs)/destinations/[id]",
      params: { id: trip.id, name: trip.destinationName }
    });
  };

  const renderRightActions = (id: string) => (
    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => handleDelete(id)}
    >
      <Ionicons name="trash" size={24} color="white" />
    </TouchableOpacity>
  );

  const renderTripItem = ({item}: {item: Trip}) => {
    const formatDate = (dateString: string) => {
      try {
        return new Date(dateString).toLocaleDateString('nl-NL', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      } catch (_e) {
        return dateString
      }
    }

    return (
      <ReanimatedSwipeable renderRightActions={() => renderRightActions(item.id!)} friction={2}>
        <TouchableOpacity
          style={[
            styles.tripCard,
            {
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              borderColor: isDarkMode ? '#334155' : 'transparent',
              borderWidth: isDarkMode ? 1 : 0,
            },
          ]}
          onPress={() => handleEdit(item)}>
          <View style={styles.tripInfo}>
            <Text style={[styles.destinationName, {color: theme.text}]}>{item.destinationName}</Text>
            <Text style={[styles.tripDates, {color: theme.subText}]}>
              {formatDate(item.startDate)} - {formatDate(item.endDate)}
            </Text>
            <Text style={styles.tripBudget}>Budget: €{item.budget}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={isDarkMode ? '#475569' : '#ccc'} />
        </TouchableOpacity>
      </ReanimatedSwipeable>
    )
  }

  if (loading)
    return (
      <View style={{flex: 1, justifyContent: 'center', backgroundColor: theme.background}}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    )

  return (
    <>
      <View style={[styles.container, {backgroundColor: theme.background}]}>
        <View style={styles.searchSection}>
          <View style={[styles.searchContainer, {backgroundColor: theme.inputBg, borderColor: theme.border}]}>
            <Ionicons name="search" size={20} color={theme.subText} style={{marginRight: 10}} />
            <TextInput
              placeholder="Zoek een bestemming..."
              placeholderTextColor={theme.subText}
              style={[styles.searchInput, {color: theme.text}]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.sortContainer}>
            <TouchableOpacity
              onPress={() => setSortBy('date')}
              style={[styles.sortButton, sortBy === 'date' && styles.sortButtonActive]}>
              <Text style={[styles.sortButtonText, sortBy === 'date' && styles.sortButtonTextActive]}>Datum</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSortBy('budget')}
              style={[styles.sortButton, sortBy === 'budget' && styles.sortButtonActive]}>
              <Text style={[styles.sortButtonText, sortBy === 'budget' && styles.sortButtonTextActive]}>Budget</Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={filteredTrips}
          renderItem={renderTripItem}
          keyExtractor={item => item.id!}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search-outline" size={64} color={theme.border} />
              <Text style={[styles.emptyText, {color: theme.subText}]}>
                {searchQuery ? 'Geen reizen gevonden' : 'Nog geen reizen gepland'}
              </Text>
            </View>
          }
        />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f8fafc', padding: 10},
  tripCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  tripInfo: {flex: 1},
  destinationName: {fontSize: 18, fontWeight: 'bold', color: '#1e293b'},
  tripDates: {color: '#64748b', marginTop: 4},
  tripBudget: {color: '#3b82f6', fontWeight: '600', marginTop: 4},
  deleteButton: {
    backgroundColor: '#ef4444',
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '88%',
    borderRadius: 12,
    marginLeft: 10,
  },
  emptyContainer: {flex: 1, alignItems: 'center', marginTop: 100},
  emptyText: {fontSize: 16, color: '#94a3b8', marginTop: 10},
  addButton: {backgroundColor: '#3b82f6', padding: 12, borderRadius: 8, marginTop: 20},
  addButtonText: {color: '#fff', fontWeight: 'bold'},
  searchSection: {marginBottom: 20},
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    height: 50,
    marginBottom: 10,
  },
  searchInput: {flex: 1, fontSize: 16},
  sortContainer: {flexDirection: 'row', gap: 10},
  sortButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3b82f6',
  },
  sortButtonActive: {backgroundColor: '#3b82f6'},
  sortButtonText: {color: '#3b82f6', fontWeight: '600'},
  sortButtonTextActive: {color: '#fff'},
})