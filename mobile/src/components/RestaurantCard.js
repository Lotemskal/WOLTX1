import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '../theme';

export default function RestaurantCard({ restaurant, onPress }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.art}>{restaurant.image ? <Image source={restaurant.image} style={styles.image} resizeMode="cover" /> : <Ionicons name="restaurant" size={52} color={colors.primary} />}<View style={styles.badge}><Text style={styles.badgeText}>25–35 min</Text></View></View>
    <View style={styles.content}><Text style={styles.name}>{restaurant.name}</Text><Text numberOfLines={2} style={styles.description}>{restaurant.description}</Text><View style={styles.meta}><Ionicons name="location-outline" size={15} color={colors.textMuted} /><Text style={styles.address}>{restaurant.address}</Text></View></View>
  </Pressable>;
}
const styles = StyleSheet.create({ card: { backgroundColor: colors.surface, borderRadius: radii.lg, marginBottom: spacing.lg, overflow: 'hidden', ...shadows.card }, pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] }, art: { height: 150, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, image: { width: '100%', height: '100%' }, badge: { position: 'absolute', right: spacing.md, bottom: spacing.md, backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, ...shadows.card }, badgeText: { fontSize: 12, fontWeight: '700', color: colors.text }, content: { padding: spacing.lg }, name: { ...typography.sectionTitle, marginBottom: spacing.xs }, description: { ...typography.body, color: colors.textMuted, marginBottom: spacing.md }, meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs }, address: { ...typography.caption, flex: 1 } });
