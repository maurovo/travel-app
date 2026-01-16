import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Destination } from '@/types/destination';
import { DestinationCard } from '@/components/DestinationCard';
import { useTheme } from '@/context/ThemeContext';
import {Ionicons} from '@expo/vector-icons'

const destinations: Destination[] = [
  { id: '1', name: 'Parijs', image: 'https://img.static-af.com/transform/45cb9a13-b167-4842-8ea8-05d0cc7a4d04/', description: 'De stad van de liefde.' },
  { id: '2', name: 'Rome', image: 'https://www.turismoroma.it/sites/default/files/Roma%20in%20breve.jpg', description: 'De eeuwige stad.' },
  { id: '3', name: 'Tokyo', image: 'https://i0.wp.com/www.touristjapan.com/wp-content/uploads/2025/02/map-of-tokyo-japan-shinjuku-scaled.jpg?fit=2560%2C1707&ssl=1', description: 'De hoofdstad van Japan.' },
  { id: '4', name: 'New York', image: 'https://www.thematravel.be/sites/default/files/styles/paragraph_slideshow_image_thumbnail/public/2025-10/New%20York%20-%20Times%20Square.jpg?h=4362216e&itok=hIrLmXr_', description: 'De stad die nooit slaapt.' },
  { id: '5', name: 'Barcelona', image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/e3/09/2a/caption.jpg?w=1200&h=-1&s=1&cx=1920&cy=1080&chk=v1_c6ec331e72316bacdc55', description: 'Geniet van de Sagrada Família en de Spaanse zon.' },
  { id: '6', name: 'Sydney', image: 'https://cdn.sanity.io/images/nxpteyfv/goguides/ec900c99793f50b69dc76672c4c1d69e2638576e-1600x1066.jpg', description: 'De stad met het iconische Opera House.' },
  { id: '7', name: 'Cairo', image: 'https://www.reis-expert.nl/wp-content/uploads/2023/03/Cairo-Egypte.jpg', description: 'Ontdek de oude piramides en de rijke geschiedenis.' },
  { id: '8', name: 'London', image: 'https://res.cloudinary.com/aenetworks/image/upload/c_fill,ar_2,w_3840,h_1920,g_auto/dpr_auto/f_auto/q_auto:eco/v1/topic-london-gettyimages-760251843-feature?_a=BAVAZGID0', description: 'Ontdek de Tower Bridge en Buckingham Palace.' },
];

export default function DestinationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'default'>('name');
  const { isDarkMode } = useTheme();

  const theme = {
    background: isDarkMode ? '#0f172a' : '#f8fafc',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    inputBg: isDarkMode ? '#1e293b' : '#fff',
    border: isDarkMode ? '#334155' : '#e2e8f0',
  }

  const filteredDestinations = useMemo(() => {
    let result = destinations.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))

    if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [searchQuery, sortBy])

  return (
    <>
      <View style={[styles.container, {backgroundColor: theme.background}]}>
        <View style={styles.header}>
          <Text style={[styles.title, {color: theme.text}]}>Bestemmingen</Text>
          <View style={[styles.searchContainer, {backgroundColor: theme.inputBg, borderColor: theme.border}]}>
            <Ionicons name="search" size={20} color={theme.subText} />
            <TextInput
              placeholder="Zoek een bestemming..."
              placeholderTextColor={theme.subText}
              style={[styles.searchInput, {color: theme.text}]}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={20} color={theme.subText} />
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.filterRow}>
            <TouchableOpacity
              style={[styles.chip, sortBy === 'name' && styles.chipActive]}
              onPress={() => setSortBy(sortBy === 'name' ? 'default' : 'name')}>
              <Ionicons name="filter-outline" size={16} color={sortBy === 'name' ? '#fff' : '#3b82f6'} />
              <Text style={[styles.chipText, sortBy === 'name' && styles.chipTextActive]}>A-Z Sorteren</Text>
            </TouchableOpacity>
          </View>
        </View>

        <FlatList
          data={filteredDestinations}
          keyExtractor={item => item.id}
          renderItem={({item}) => <DestinationCard item={item} />}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="map-outline" size={64} color={theme.border} />
              <Text style={[styles.emptyText, {color: theme.subText}]}>
                Geen bestemmingen gevonden voor "{searchQuery}"
              </Text>
            </View>
          }
        />
      </View>
    </>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1, padding: 20},
  title: {fontSize: 24, fontWeight: 'bold', marginBottom: 20},
  header: {
    padding: 15,
    paddingBottom: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    height: 50,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3b82f6',
    gap: 6,
  },
  chipActive: {
    backgroundColor: '#3b82f6',
  },
  chipText: {
    color: '#3b82f6',
    fontWeight: '600',
    fontSize: 14,
  },
  chipTextActive: {
    color: '#fff',
  },
  listContent: {
    padding: 15,
    paddingTop: 5,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 50,
    padding: 20,
  },
  emptyText: {
    marginTop: 15,
    fontSize: 16,
    textAlign: 'center',
  },
})