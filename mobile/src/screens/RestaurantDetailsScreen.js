import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import MenuItemCard from '../components/MenuItemCard';
import { AppButton, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/catalog';
import { getRestaurantById, getRestaurantProducts } from '../services/api';
import { colors, spacing, typography } from '../theme';

const adaptProduct = (product) => ({
  ...product,
  id: product.id || product._id,
  price: product.priceCents / 100,
  image: PRODUCTS.find((item) => item.name === product.name)?.image,
});

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurantId, restaurantName = 'Restaurant' } = route.params || {};
  const { userToken } = useAuth();
  const { items, addItem, itemCount, subtotal } = useCart();
  const [restaurant, setRestaurant] = useState({ name: restaurantName });
  const [menu, setMenu] = useState([]);
  const [lastAdded, setLastAdded] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getRestaurantById(restaurantId, userToken), getRestaurantProducts(restaurantId, userToken)])
      .then(([restaurantData, productData]) => {
        if (!active) return;
        setRestaurant(restaurantData);
        setMenu(productData.filter((item) => item.isAvailable !== false).map(adaptProduct));
        setLoadError('');
      })
      .catch((error) => active && setLoadError(error.message))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [restaurantId, userToken]);

  const add = (item) => {
    addItem(item, restaurantId, restaurant.name || restaurantName);
    setLastAdded(`${item.name} added to your cart`);
  };

  return <Screen contentStyle={styles.screen}>
    <FlatList
      data={menu}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MenuItemCard item={item} quantity={items.find((cartItem) => cartItem.id === item.id)?.quantity || 0} onAdd={() => add(item)} />}
      ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>25–35 min · ₪12 delivery</Text><Text style={styles.title}>{restaurant.name || restaurantName}</Text><Text style={styles.subtitle}>{restaurant.description || 'Freshly made favorites, delivered to your door.'}</Text>{lastAdded ? <View style={styles.notice}><Text style={styles.noticeText}>✓ {lastAdded}</Text></View> : null}<Text style={styles.menu}>Menu</Text>{loading ? <ActivityIndicator size="large" color={colors.primary} /> : null}{loadError ? <Text style={styles.error}>{loadError}</Text> : null}{!loading && !loadError && !menu.length ? <Text style={styles.empty}>No available menu items.</Text> : null}</View>}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
    {itemCount > 0 ? <View style={styles.footer}><AppButton title={`View cart (${itemCount}) · ₪${subtotal.toFixed(2)}`} onPress={() => navigation.navigate('CartTab')} /></View> : null}
  </Screen>;
}

const styles = StyleSheet.create({ screen: { paddingHorizontal: 0 }, list: { paddingHorizontal: spacing.lg, paddingBottom: 110 }, header: { paddingTop: spacing.md }, eyebrow: { ...typography.caption, color: colors.primaryPressed, fontWeight: '700', marginBottom: spacing.sm }, title: { ...typography.screenTitle }, subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm }, notice: { backgroundColor: '#EAF8F1', padding: spacing.md, borderRadius: 12, marginTop: spacing.lg }, noticeText: { color: colors.success, fontWeight: '700' }, menu: { ...typography.sectionTitle, marginTop: spacing.xl, marginBottom: spacing.md }, error: { ...typography.body, color: colors.error, marginBottom: spacing.lg }, empty: { ...typography.body, color: colors.textMuted, marginBottom: spacing.lg }, footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border } });
