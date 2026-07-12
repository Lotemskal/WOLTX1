import React, { useMemo, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RestaurantCard from '../components/RestaurantCard';
import { AppInput, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { usePreferences } from '../context/PreferencesContext';
import { colors, spacing, typography } from '../theme';
import { RESTAURANTS } from '../data/catalog';

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState(''); const { user } = useAuth(); const { accent } = usePreferences();
  const results = useMemo(() => RESTAURANTS.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  return <Screen contentStyle={styles.screen}><View style={styles.header}><View><Text style={styles.greeting}>Hi, {user?.fullName?.split(' ')[0] || user?.username}</Text><View style={styles.location}><Ionicons name="location" size={15} color={accent} /><Text style={[styles.locationText, { color: accent }]} numberOfLines={1}>{user?.address || 'Your delivery address'}</Text></View></View>{user?.image ? <Image source={{ uri: user.image }} style={styles.avatar} /> : <View style={[styles.avatar, styles.fallback, { backgroundColor: `${accent}20` }]}><Text style={{ color: accent, fontWeight: '900' }}>{(user?.username || 'U')[0].toUpperCase()}</Text></View>}</View><Text style={styles.title}>What are you craving?</Text><AppInput placeholder="Search restaurants or food" value={query} onChangeText={setQuery} style={styles.search} /><Text style={styles.section}>Popular near you</Text><FlatList horizontal data={results} keyExtractor={(item) => item.id} renderItem={({ item }) => <View style={styles.cardWrap}><RestaurantCard restaurant={item} onPress={() => navigation.navigate('RestaurantDetails', { restaurantId: item.id, restaurantName: item.name })} /></View>} ListEmptyComponent={<Text style={styles.empty}>No restaurants match “{query}”.</Text>} contentContainerStyle={styles.list} showsHorizontalScrollIndicator={false} /></Screen>;
}
const styles = StyleSheet.create({ screen: { paddingTop: spacing.lg }, header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, greeting: { fontSize: 19, fontWeight: '800', color: colors.text }, location: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs, maxWidth: 270 }, locationText: { fontSize: 13, fontWeight: '700', flexShrink: 1 }, avatar: { width: 46, height: 46, borderRadius: 23 }, fallback: { alignItems: 'center', justifyContent: 'center' }, title: { ...typography.screenTitle, marginTop: spacing.xl, marginBottom: spacing.lg }, search: { marginBottom: spacing.md }, section: { ...typography.sectionTitle, marginBottom: spacing.md }, list: { paddingRight: spacing.lg, paddingBottom: spacing.xxl }, cardWrap: { width: 300, marginRight: spacing.lg }, empty: { ...typography.body, color: colors.textMuted, paddingVertical: spacing.xl } });
