import { useNavigation } from 'expo-router';
import React, { FunctionComponent } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
}

const destinations: Destination[] = [
  { id: '1', name: 'Parijs', image: 'https://img.static-af.com/transform/45cb9a13-b167-4842-8ea8-05d0cc7a4d04/', description: 'De stad van de liefde.' },
  { id: '2', name: 'Rome', image: 'https://www.turismoroma.it/sites/default/files/Roma%20in%20breve.jpg', description: 'De eeuwige stad.' },
  { id: '3', name: 'Tokyo', image: 'https://i0.wp.com/www.touristjapan.com/wp-content/uploads/2025/02/map-of-tokyo-japan-shinjuku-scaled.jpg?fit=2560%2C1707&ssl=1', description: 'De hoofdstad van Japan.' },
];

const DestinationsPage: FunctionComponent = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }: { item: Destination }) => (
    <TouchableOpacity 
      style={styles.destinationCard}
      //onPress={() => navigation.navigate('DestinationDetails', { destinationId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bestemmingen</Text>
      <FlatList
        data={destinations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  destinationCard: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});

export default DestinationsPage;
