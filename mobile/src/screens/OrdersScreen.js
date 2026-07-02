import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../context/AuthContext';

const MOCK_ORDERS = [
  { id: 'o1', restaurantName: 'Pizza Palace', items: '2x Margherita Pizza', total: '102.00 ₪', date: 'Yesterday, 18:32' },
  { id: 'o2', restaurantName: 'Sushi Corner', items: '1x Salmon Roll, 1x California Roll', total: '84.00 ₪', date: '25 Jun 2026, 13:10' }
];

export default function OrdersScreen() {
  const { logout } = useAuth();

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.restName}>{item.restaurantName}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text style={styles.items}>{item.items}</Text>
      <View style={styles.footer}>
        <Text style={styles.totalLabel}>Total paid:</Text>
        <Text style={styles.total}>{item.total}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>My Orders</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={MOCK_ORDERS}
          keyExtractor={(item) => item.id}
          renderItem={renderOrder}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333333',
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#ff4d4d',
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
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
    marginBottom: 8,
  },
  restName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  date: {
    fontSize: 12,
    color: '#999999',
  },
  items: {
    fontSize: 15,
    color: '#666666',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    paddingTop: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: '#999999',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00c2e8',
  },
});
