import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';

const MOCK_RESTAURANTS = [
  { id: '1', name: 'Pizza Palace', description: 'Best pizza in town', address: '5 Herzl St', phone: '0521234567' },
  { id: '2', name: 'Sushi Corner', description: 'Fresh sushi rolls', address: '12 Dizengoff St', phone: '0539876543' },
  { id: '3', name: 'Burger Barn', description: 'Juicy American burgers', address: '8 Rothschild Blvd', phone: '0543332211' }
];

export default function HomeScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('RestaurantDetails', {
        restaurantId: item.id,
        restaurantName: item.name
      })}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.restaurantName}>{item.name}</Text>
      </View>
      <Text style={styles.restaurantDesc}>{item.description}</Text>
      <Text style={styles.restaurantAddress}>📍 {item.address}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Discovery</Text>
        <FlatList
          data={MOCK_RESTAURANTS}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
    marginTop: 8,
  },
  list: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  restaurantName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00c2e8',
  },
  restaurantDesc: {
    fontSize: 15,
    color: '#666666',
    marginBottom: 10,
  },
  restaurantAddress: {
    fontSize: 13,
    color: '#999999',
  },
});
