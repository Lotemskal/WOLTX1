import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { AppButton, ErrorMessage, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { getOrders } from '../services/api';
import { PRODUCTS, RESTAURANTS } from '../data/catalog';
import { colors, radii, shadows, spacing, typography } from '../theme';

function getRestaurantName(id) {
  return RESTAURANTS.find((restaurant) => restaurant.id === id)?.name || 'Restaurant';
}

function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

function describeProducts(products = []) {
  return products.map((item) => {
    const product = getProduct(item.id);
    return `${item.quantity}× ${product?.name || 'Menu item'}`;
  }).join(', ');
}

function calculateTotal(products = []) {
  const subtotal = products.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);
  return subtotal + (products.length ? 12 : 0);
}

function formatDate(value) {
  if (!value) return 'Just now';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleString('en-IL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export default function OrdersScreen() {
  const { logout, userToken } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const confirmLogout = () => Alert.alert(
    'Log out?',
    'You will return to the login screen.',
    [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: logout },
    ],
  );

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getOrders(userToken);
      setOrders(Array.isArray(data) ? [...data].reverse() : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [userToken]);

  useFocusEffect(useCallback(() => { loadOrders(); }, [loadOrders]));

  return (
    <Screen contentStyle={styles.screen}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, !orders.length && styles.emptyList]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={(
          <View>
            <View style={styles.header}>
              <View><Text style={styles.title}>My orders</Text><Text style={styles.subtitle}>Your real order history</Text></View>
              <AppButton title="Log out" variant="danger" onPress={confirmLogout} accessibilityLabel="Log out of the app" style={styles.logout} />
            </View>
            <ErrorMessage message={error} />
          </View>
        )}
        ListEmptyComponent={loading
          ? <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /><Text style={styles.emptyText}>Loading your orders...</Text></View>
          : error
            ? <View style={styles.center}><AppButton title="Try again" onPress={loadOrders} /></View>
            : <View style={styles.center}><Ionicons name="receipt-outline" size={48} color={colors.primary} /><Text style={styles.emptyTitle}>No orders yet</Text><Text style={styles.emptyText}>Your completed orders will appear here.</Text></View>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.icon}><Ionicons name="restaurant-outline" size={20} color={colors.success} /></View>
            <View style={styles.content}>
              <View style={styles.top}>
                <Text style={styles.name}>{getRestaurantName(item.restaurantId)}</Text>
                <Text style={styles.total}>₪{calculateTotal(item.products).toFixed(2)}</Text>
              </View>
              <Text style={styles.items}>{describeProducts(item.products)}</Text>
              <Text style={styles.date}>Preparing · {formatDate(item.createdAt)}</Text>
            </View>
          </View>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingTop: 0 },
  list: { paddingTop: spacing.lg, paddingBottom: spacing.xxl },
  emptyList: { flexGrow: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl },
  title: { ...typography.screenTitle },
  subtitle: { ...typography.caption, marginTop: spacing.xs },
  logout: { minHeight: 42, paddingHorizontal: spacing.lg },
  card: { flexDirection: 'row', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.lg, marginBottom: spacing.md, ...shadows.card },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EAF8F1', alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  content: { flex: 1 },
  top: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  name: { fontSize: 17, fontWeight: '800', color: colors.text, flex: 1 },
  total: { fontSize: 16, fontWeight: '800', color: colors.text },
  items: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm },
  date: { ...typography.caption, color: colors.success, fontWeight: '700', marginTop: spacing.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: spacing.xxxl },
  emptyTitle: { ...typography.sectionTitle, marginTop: spacing.lg },
  emptyText: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm },
});
