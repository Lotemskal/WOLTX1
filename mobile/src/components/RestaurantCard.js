import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '../theme';

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80", // Pizza
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", // Burger
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80", // Salad
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80", // Generic
  "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=500&q=80", // Cafe/Dessert
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80"  // Mexican/Taco
];

const getRestaurantImage = (name = "", id = "0") => {
  const lowercase = String(name ?? '').toLowerCase();
  if (lowercase.includes("pizza")) return DEFAULT_IMAGES[0];
  if (lowercase.includes("burger") || lowercase.includes("palace") || lowercase.includes("meat")) return DEFAULT_IMAGES[1];
  if (lowercase.includes("salad") || lowercase.includes("green") || lowercase.includes("vegan") || lowercase.includes("bowl")) return DEFAULT_IMAGES[2];
  if (lowercase.includes("sweet") || lowercase.includes("dessert") || lowercase.includes("cafe") || lowercase.includes("morning")) return DEFAULT_IMAGES[4];
  if (lowercase.includes("mex") || lowercase.includes("taco") || lowercase.includes("spicy")) return DEFAULT_IMAGES[5];
  
  // fallback using ID as seed
  const numId = parseInt(String(id ?? '').replace(/\D/g, "")) || 0;
  const index = numId % DEFAULT_IMAGES.length;
  return DEFAULT_IMAGES[index];
};

export default function RestaurantCard({ restaurant, onPress, onEdit, onDelete }) {
  const imageUrl = getRestaurantImage(restaurant?.name, restaurant?.id);
  
  const imageSource = restaurant?.image
    ? (typeof restaurant.image === 'string' ? { uri: restaurant.image } : restaurant.image)
    : { uri: imageUrl };

  return (
    <Pressable 
      accessibilityRole="button" 
      onPress={onPress} 
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.art}>
        {imageSource ? (
          <Image 
            source={imageSource} 
            style={styles.image} 
            resizeMode="cover" 
          />
        ) : (
          <Ionicons name="restaurant" size={52} color={colors.primary} />
        )}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>25–35 min</Text>
        </View>
        {(onEdit || onDelete) && (
          <View style={styles.adminOverlay}>
            {onEdit && (
              <Pressable 
                accessibilityRole="button"
                accessibilityLabel="Edit restaurant"
                onPress={(e) => { e.stopPropagation(); onEdit(); }} 
                style={styles.adminBtn}
              >
                <Ionicons name="create" size={16} color={colors.white} />
              </Pressable>
            )}
            {onDelete && (
              <Pressable 
                accessibilityRole="button"
                accessibilityLabel="Delete restaurant"
                onPress={(e) => { e.stopPropagation(); onDelete(); }} 
                style={[styles.adminBtn, styles.deleteBtn]}
              >
                <Ionicons name="trash" size={16} color={colors.white} />
              </Pressable>
            )}
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{restaurant?.name || 'Restaurant'}</Text>
        <Text numberOfLines={2} style={styles.description}>{restaurant?.description || ''}</Text>
        <View style={styles.meta}>
          <Ionicons name="location-outline" size={15} color={colors.textMuted} />
          <Text style={styles.address}>{restaurant?.address || ''}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({ card: { backgroundColor: colors.surface, borderRadius: radii.lg, marginBottom: spacing.lg, overflow: 'hidden', ...shadows.card }, pressed: { opacity: 0.88, transform: [{ scale: 0.99 }] }, art: { height: 150, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, image: { width: '100%', height: '100%' }, badge: { position: 'absolute', right: spacing.md, bottom: spacing.md, backgroundColor: colors.surface, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, ...shadows.card }, badgeText: { fontSize: 12, fontWeight: '700', color: colors.text }, content: { padding: spacing.lg }, name: { ...typography.sectionTitle, marginBottom: spacing.xs }, description: { ...typography.body, color: colors.textMuted, marginBottom: spacing.md }, meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs }, address: { ...typography.caption, flex: 1 }, adminOverlay: { position: 'absolute', top: spacing.md, left: spacing.md, flexDirection: 'row', gap: spacing.sm }, adminBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0, 166, 214, 0.9)', alignItems: 'center', justifyContent: 'center', ...shadows.card }, deleteBtn: { backgroundColor: 'rgba(235, 87, 87, 0.9)' } });
