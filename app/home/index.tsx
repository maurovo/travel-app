import { useNavigation } from 'expo-router';
import React, { FunctionComponent } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';

const HomePage: FunctionComponent = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
          source={{ uri: 'https://www.tourismupdate.com/files/styles/article_large/public/article/headline/2025-04/globaltravelandtourism.jpeg?itok=93g_aXH0' }}
          style={styles.image}
        />
      <Text style={styles.title}>Welkom bij de Reisplanner</Text>
      <View style={styles.button}>
        <Button 
          title="Start een nieuwe reis"
          //onPress={() => navigation.navigate('destinations')}
        />
      </View>
      <View style={styles.button}>
      <Button 
        title="Bekijk je eerdere reizen" 
        onPress={() => console.log('Eerdere reizen bekeken')} 
      />
      </View>
      <View style={styles.button}>
      <Button 
        title="Instellingen" 
        onPress={() => console.log('Instellingen geopend')} 
      />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
  },
  button: {
    padding: 10,
  }
});

export default HomePage;
