import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { usePreferences } from '../context/PreferencesContext';

export default function MenuItemCard({ item, quantity = 0, onAdd }) {
  const { accent } = usePreferences();
  return <View style={styles.card}>{item.image ? <Image source={item.image} style={styles.image} resizeMode="cover" /> : <View style={[styles.image, styles.fallback]}><Ionicons name="fast-food" size={32} color={colors.primary} /></View>}<View style={styles.info}><Text style={styles.name}>{item.name}</Text><Text numberOfLines={2} style={styles.description}>{item.description}</Text><Text style={styles.price}>₪{item.price.toFixed(2)}</Text></View><Pressable accessibilityRole="button" accessibilityLabel={`Add ${item.name} to cart`} onPress={onAdd} style={({ pressed }) => [styles.add, { backgroundColor: `${accent}20` }, pressed && styles.pressed]}>{quantity > 0 ? <Text style={[styles.quantity, { color: accent }]}>{quantity}</Text> : <Ionicons name="add" size={24} color={accent} />}</Pressable></View>;
}
const styles = StyleSheet.create({ card: { minHeight: 132, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadows.card }, image: { width: 96, height: 104, borderRadius: radii.md, backgroundColor: colors.primarySoft }, fallback: { alignItems: 'center', justifyContent: 'center' }, info: { flex: 1, paddingHorizontal: spacing.md }, name: { ...typography.sectionTitle, fontSize: 17 }, description: { ...typography.caption, marginVertical: spacing.sm }, price: { fontSize: 16, fontWeight: '800', color: colors.text }, add: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, pressed: { backgroundColor: '#D2F0F8', transform: [{ scale: 0.96 }] }, quantity: { color: colors.primaryPressed, fontSize: 17, fontWeight: '800' } });
