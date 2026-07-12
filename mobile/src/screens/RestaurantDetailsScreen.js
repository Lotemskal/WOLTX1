import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import MenuItemCard from '../components/MenuItemCard';
import { AppButton, Screen } from '../components/ui';
import { useCart } from '../context/CartContext';
import { colors, spacing, typography } from '../theme';
import { PRODUCTS } from '../data/catalog';

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurantId = '1', restaurantName = 'Pizza Palace' } = route.params || {};
  const { items, addItem, itemCount, subtotal } = useCart();
  const [lastAdded, setLastAdded] = useState('');
  const add = (item) => { addItem(item, restaurantId, restaurantName); setLastAdded(`${item.name} added to your cart`); };
  const menu = PRODUCTS.filter((product) => product.restaurantId === restaurantId);
  return <Screen contentStyle={styles.screen}><FlatList data={menu} keyExtractor={(item) => item.id} renderItem={({ item }) => <MenuItemCard item={item} quantity={items.find((cartItem) => cartItem.id === item.id)?.quantity || 0} onAdd={() => add(item)} />} ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>25–35 min · ₪12 delivery</Text><Text style={styles.title}>{restaurantName}</Text><Text style={styles.subtitle}>Freshly made favorites, delivered to your door.</Text>{lastAdded ? <View style={styles.notice}><Text style={styles.noticeText}>✓ {lastAdded}</Text></View> : null}<Text style={styles.menu}>Menu</Text></View>} contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
    {itemCount > 0 ? <View style={styles.footer}><AppButton title={`View cart (${itemCount}) · ₪${subtotal.toFixed(2)}`} onPress={() => navigation.navigate('CartTab')} /></View> : null}
  </Screen>;
}
const styles = StyleSheet.create({ screen: { paddingHorizontal: 0 }, list: { paddingHorizontal: spacing.lg, paddingBottom: 110 }, header: { paddingTop: spacing.md }, eyebrow: { ...typography.caption, color: colors.primaryPressed, fontWeight: '700', marginBottom: spacing.sm }, title: { ...typography.screenTitle }, subtitle: { ...typography.body, color: colors.textMuted, marginTop: spacing.sm }, notice: { backgroundColor: '#EAF8F1', padding: spacing.md, borderRadius: 12, marginTop: spacing.lg }, noticeText: { color: colors.success, fontWeight: '700' }, menu: { ...typography.sectionTitle, marginTop: spacing.xl, marginBottom: spacing.md }, footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: spacing.lg, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border } });
