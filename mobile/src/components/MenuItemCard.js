import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, shadows, spacing, typography } from '../theme';
import { usePreferences } from '../context/PreferencesContext';

export default function MenuItemCard({ item, quantity = 0, onAdd, onEdit, onDelete }) {
  const { accent } = usePreferences();
  
  const imageSource = typeof item.image === 'string' && item.image
    ? { uri: item.image }
    : (item.image || null);

  return (
    <View style={styles.card}>
      {imageSource ? (
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, { alignItems: 'center', justifyContent: 'center', backgroundColor: `${accent}15` }]}>
          <Ionicons name="fast-food" size={32} color={accent} />
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text numberOfLines={2} style={styles.description}>{item.description}</Text>
        <Text style={styles.price}>₪{item.price.toFixed(2)}</Text>
      </View>
      {onEdit || onDelete ? (
        <View style={styles.adminCol}>
          {onEdit && (
            <Pressable 
              accessibilityRole="button"
              accessibilityLabel={`Edit ${item.name}`}
              onPress={onEdit} 
              style={[styles.adminBtn, { backgroundColor: `${accent}15` }]}
            >
              <Ionicons name="create-outline" size={18} color={accent} />
            </Pressable>
          )}
          {onDelete && (
            <Pressable 
              accessibilityRole="button"
              accessibilityLabel={`Delete ${item.name}`}
              onPress={onDelete} 
              style={[styles.adminBtn, styles.deleteBtn]}
            >
              <Ionicons name="trash-outline" size={18} color={colors.error} />
            </Pressable>
          )}
        </View>
      ) : (
        <Pressable 
          accessibilityRole="button" 
          accessibilityLabel={`Add ${item.name} to cart`} 
          onPress={onAdd} 
          style={({ pressed }) => [styles.add, { backgroundColor: `${accent}20` }, pressed && styles.pressed]}
        >
          {quantity > 0 ? (
            <Text style={[styles.quantity, { color: accent }]}>{quantity}</Text>
          ) : (
            <Ionicons name="add" size={24} color={accent} />
          )}
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({ card: { minHeight: 132, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radii.lg, padding: spacing.md, marginBottom: spacing.md, ...shadows.card }, image: { width: 96, height: 104, borderRadius: radii.md, backgroundColor: colors.primarySoft }, info: { flex: 1, paddingHorizontal: spacing.md }, name: { ...typography.sectionTitle, fontSize: 17 }, description: { ...typography.caption, marginVertical: spacing.sm }, price: { fontSize: 16, fontWeight: '800', color: colors.text }, add: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }, pressed: { backgroundColor: '#D2F0F8', transform: [{ scale: 0.96 }] }, quantity: { fontSize: 17, fontWeight: '800' }, adminCol: { gap: spacing.sm, alignItems: 'center' }, adminBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' }, deleteBtn: { backgroundColor: colors.errorSoft } });
