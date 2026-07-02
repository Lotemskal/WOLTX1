import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';

const MOCK_PRODUCTS = [
  { id: 'p1', name: 'Margherita Pizza', price: '45.00 ₪', description: 'Tomato and mozzarella' },
  { id: 'p2', name: 'Garlic Bread', price: '18.00 ₪', description: 'Crispy bread with fresh herbs' },
  { id: 'p3', name: 'Salmon Roll', price: '52.00 ₪', description: 'Fresh salmon with avocado' }
];

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurantId, restaurantName } = route.params || { restaurantId: '1', restaurantName: 'Pizza Palace' };

  const renderProduct = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDesc}>{item.description}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => {
          alert(`${item.name} added to cart!`);
          // Navigate to Cart screen (which is in the Cart tab!)
          // Note: In nested navigation, we can navigate directly to the tab named 'CartTab' or root screen 'Cart'
          navigation.navigate('CartTab');
        }}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>{restaurantName}</Text>
          <Text style={styles.sub}>ID: {restaurantId} | Menu Items</Text>
        </View>

        <FlatList
          data={MOCK_PRODUCTS}
          keyExtractor={(item) => item.id}
          renderItem={renderProduct}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => navigation.navigate('CartTab')}
        >
          <Text style={styles.cartButtonText}>View Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 20,
    marginTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
  },
  sub: {
    fontSize: 14,
    color: '#888888',
    marginTop: 4,
  },
  list: {
    paddingBottom: 80,
  },
  productCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  productInfo: {
    flex: 1,
    paddingRight: 16,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  productDesc: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00c2e8',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#00c2e8',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00c2e8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: -2,
  },
  cartButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    height: 56,
    backgroundColor: '#00c2e8',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00c2e8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  cartButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
